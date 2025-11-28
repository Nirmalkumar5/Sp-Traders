const request = require("supertest");
const fs = require("fs");
const path = require("path");

const serverPath = path.join(__dirname, "..", "index.js");
let server;

beforeAll(() => {
  const DB = path.join(__dirname, "..", "db.json");
  if (!fs.existsSync(DB)) fs.writeFileSync(DB, JSON.stringify({ products: [], orders: [] }, null, 2));
  // require the server file to start the app
  server = require(serverPath);
});

afterAll((done) => {
  if (server && server.close) server.close(done);
  else done();
});

test("GET /api/products returns array", async () => {
  const res = await request("http://localhost:4000").get("/api/products");
  expect(res.status).toBe(200);
  expect(Array.isArray(res.body)).toBe(true);
});

test("POST /api/orders creates order", async () => {
  const order = {
    customer: { name: "Tester", email: "t@t.com", phone: "999" },
    items: [{ id: "p1", title: "Item", price: 100, qty: 2 }]
  };
  const res = await request("http://localhost:4000").post("/api/orders").send(order).set("Accept", "application/json");
  expect(res.status).toBe(200);
  expect(res.body.id).toBeDefined();
  expect(res.body.total).toBe(200);
});

let jwtToken;

test("POST /api/admin/login returns JWT", async () => {
  const res = await request("http://localhost:4000").post("/api/admin/login").send({ username: "admin", password: "admin123" });
  expect(res.status).toBe(200);
  expect(res.body.token).toBeDefined();
  jwtToken = res.body.token;
});

test("GET /api/orders/export.csv with JWT returns CSV", async () => {
  const res = await request("http://localhost:4000").get("/api/orders/export.csv").set("Authorization", `Bearer ${jwtToken}`);
  expect(res.status).toBe(200);
  expect(res.headers['content-type']).toContain('text/csv');
  expect(res.text.length).toBeGreaterThan(10);
});
