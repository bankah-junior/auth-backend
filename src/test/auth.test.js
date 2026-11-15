const app = require("../app");
const request = require("supertest");
const mongoose = require("mongoose");
const User = require("../models/user");

jest.setTimeout(20000);

beforeAll(async () => {
  await mongoose.connect(
    process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/secureAuth"
  );
});

beforeEach(async () => {
  await User.deleteMany({});
});

afterAll(async () => {
  await mongoose.connection.close();
});

describe("Auth Routes", () => {
  it("should register a new user", async () => {
    const response = await request(app).post("/api/auth/register").send({
      name: "John Doe",
      email: "john@example.com",
      password: "password123",
      address: "111 Main St",
      phone: "0262291910",
    });
    expect(response.status).toBe(201);
    expect(response.body.user).toHaveProperty("id");
    expect(response.body.user).toHaveProperty("email", "john@example.com");
    expect(response.body.tokens).toHaveProperty("accessToken");
    expect(response.body.tokens).toHaveProperty("refreshToken");
  });

  it("should not register user with missing fields", async () => {
    const response = await request(app).post("/api/auth/register").send({
      email: "missing@example.com",
      password: "password123",
    });
    expect(response.status).toBe(400);
    expect(response.body).toHaveProperty("errors");
    expect(Array.isArray(response.body.errors)).toBe(true);
  });

  it("should not register user with existing email", async () => {
    await request(app).post("/api/auth/register").send({
      name: "Jane Doe",
      email: "jane@example.com",
      password: "password123",
      address: "222 Main St",
      phone: "0262991911",
    });
    const response = await request(app).post("/api/auth/register").send({
      name: "Jane Doe",
      email: "jane@example.com",
      password: "password123",
      address: "222 Main St",
      phone: "0262991911",
    });
    expect(response.status).toBe(409);
    expect(response.body).toHaveProperty("error");
  });

  it("should login a registered user", async () => {
    await request(app).post("/api/auth/register").send({
      name: "Bob Smith",
      email: "bob@example.com",
      password: "password123",
      address: "333 Main St",
      phone: "0262991712",
    });
    const response = await request(app).post("/api/auth/login").send({
      email: "bob@example.com",
      password: "password123",
    });
    expect(response.status).toBe(200);
    expect(response.body.tokens).toHaveProperty("accessToken");
    expect(response.body.tokens).toHaveProperty("refreshToken");
  });

  it("should not login with wrong password", async () => {
    await request(app).post("/api/auth/register").send({
      name: "Alice Smith",
      email: "alice@example.com",
      password: "password123",
      address: "444 Main St",
      phone: "0262991913",
    });
    const response = await request(app).post("/api/auth/login").send({
      email: "alice@example.com",
      password: "wrongpassword",
    });
    expect(response.status).toBe(401);
    expect(response.body).toHaveProperty("error");
  });

  it("should not login with non-existent email", async () => {
    const response = await request(app).post("/api/auth/login").send({
      email: "notfound@example.com",
      password: "password123",
    });
    expect(response.status).toBe(401);
    expect(response.body).toHaveProperty("error");
  });
});
