const express = require('express')
const fs = require('fs')
const path = require('path')
const cors = require('cors')
const bodyParser = require('body-parser')
const shortid = require('shortid')

const app = express()
app.use(cors())
app.use(bodyParser.json())

const DB = path.join(__dirname, 'db.json')
function readDB(){
  if(!fs.existsSync(DB)) fs.writeFileSync(DB, JSON.stringify({ products: [], orders: [] }, null, 2))
  return JSON.parse(fs.readFileSync(DB, 'utf8'))
}
function writeDB(data){ fs.writeFileSync(DB, JSON.stringify(data, null, 2)) }

// seed default products if empty
app.get('/api/seed', (req, res) => {
  const db = readDB()
  if(db.products.length === 0){
    db.products = [
      { id: 'juki-ddl-8700', title:'JUKI DDL-8700', category:'Machines', price:45000, short:'Industrial straight stitch', img:'/logo.png' },
      { id: 'brother-home', title:'Brother Home', category:'Machines', price:18500, short:'Computerized home machine', img:'/logo.png' },
      { id: 'stand-steel', title:'Adjustable Stand', category:'Stands', price:5200, short:'Steel adjustable stand', img:'/logo.png' },
      { id: 'sparekit-basic', title:'Spare Kit', category:'Spare Parts', price:2800, short:'Needles, belts, bobbins', img:'/logo.png' },
    ]
    writeDB(db)
  }
  res.json(db.products)
})

app.get('/api/products', (req,res) => {
  const db = readDB()
  res.json(db.products)
})
app.get('/api/products/:id', (req,res) => {
  const db = readDB()
  const p = db.products.find(x=>x.id===req.params.id)
  if(!p) return res.status(404).json({ error:'Not found' })
  res.json(p)
})

app.get('/api/orders', (req,res) => {
  const db = readDB()
  res.json(db.orders || [])
})

app.post('/api/orders', (req,res) => {
  const db = readDB()
  const order = {
    id: 'ORD-' + shortid.generate().toUpperCase(),
    date: new Date().toISOString(),
    customer: req.body.customer || {},
    items: req.body.items || [],
    total: (req.body.items || []).reduce((s,i)=> s + (i.price||0) * (i.qty||1), 0)
  }
  db.orders.unshift(order)
  writeDB(db)
  res.json(order)
})

const PORT = process.env.PORT || 4000
app.listen(PORT, ()=> console.log('Backend running on', PORT))



// --- JWT & Admin auth setup ---
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

// Simple admin user - in production, store in DB/env
const ADMIN_USERNAME = process.env.ADMIN_USER || 'admin';
const ADMIN_PASSWORD = process.env.ADMIN_PASS || 'admin123'; // Note: hashed below

// Create an in-memory hashed password for comparison (if env password changed, regenerate)
const ADMIN_PASSWORD_HASH = bcrypt.hashSync(ADMIN_PASSWORD, 10);

// Admin login - returns JWT
app.post('/api/admin/login', (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password) return res.status(400).json({ error: 'username and password required' });

  if (username !== ADMIN_USERNAME) return res.status(401).json({ error: 'Invalid credentials' });
  // compare hashed password
  if (!bcrypt.compareSync(password, ADMIN_PASSWORD_HASH)) return res.status(401).json({ error: 'Invalid credentials' });

  const token = jwt.sign({ role: 'admin', username }, process.env.JWT_SECRET || 'super-secret-jwt', { expiresIn: '1d' });
  res.json({ token });
});

// JWT admin middleware
function adminAuth(req, res, next){
  const auth = req.headers.authorization;
  if(!auth || !auth.startsWith('Bearer ')) return res.status(401).json({ error: 'Missing or invalid Authorization header' });
  const token = auth.split(' ')[1];
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET || 'super-secret-jwt');
    // attach payload if needed
    req.admin = payload;
    return next();
  } catch (err) {
    return res.status(403).json({ error: 'Invalid or expired token' });
  }
}

// CSV export endpoint (protected)
app.get('/api/orders/export.csv', adminAuth, (req, res) => {
  const db = readDB();
  const orders = db.orders || [];
  const header = ['Order ID','Date','Customer','Email','Phone','Item ID','Item','Qty','Unit Price','Currency','Line Total','Order Total'];
  const rows = [header];
  orders.forEach(o => {
    (o.items || []).forEach(it => {
      rows.push([o.id, o.date, (o.customer && o.customer.name) || '', (o.customer && o.customer.email) || '', (o.customer && o.customer.phone) || '', it.id || '', it.title || '', it.qty || 0, it.price || 0, it.currency || 'INR', (it.qty||0)*(it.price||0), o.total || 0]);
    });
  });
  const csv = rows.map(r => r.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(',')).join('\n');
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', 'attachment; filename="sp_traders_orders_' + new Date().toISOString().slice(0,10) + '.csv"');
  res.send(csv);
});
