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

describe("User Routes", () => {
  it("should get user profile", async () => {
    const response = await request(app).post("/api/auth/register").send({
      name: "Bohn Doe",
      email: "bohn@example.com",
      password: "password123",
      address: "555 Main St",
      phone: "0261991910",
    });
    expect(response.status).toBe(201);
    const accessToken = response.body.tokens.accessToken;
    expect(accessToken).toBeDefined();
    const profileRes = await request(app)
      .get("/api/users/me")
      .set("Authorization", `Bearer ${accessToken}`);
    expect(profileRes.status).toBe(200);
    expect(profileRes.body).toHaveProperty("email", "bohn@example.com");
    expect(profileRes.body).toHaveProperty("name", "Bohn Doe");
    expect(profileRes.body).toHaveProperty("address", "555 Main St");
    expect(profileRes.body).toHaveProperty("phone", "0261991910");
  });

  it("should update user profile", async () => {
    const response = await request(app).post("/api/auth/register").send({
      name: "John Doe",
      email: "john@example.com",
      password: "password123",
      address: "666 Main St",
      phone: "0262991910",
    });
    expect(response.status).toBe(201);
    const accessToken = response.body.tokens.accessToken;
    expect(accessToken).toBeDefined();
    const profileRes = await request(app)
      .patch("/api/users/me")
      .set("Authorization", `Bearer ${accessToken}`)
      .send({ name: "John Does", address: "777 Main St", phone: "0262991810" });
    expect(profileRes.status).toBe(200);
    expect(profileRes.body).toHaveProperty("name", "John Does");
    expect(profileRes.body).toHaveProperty("address", "777 Main St");
    expect(profileRes.body).toHaveProperty("phone", "0262991810");
  });

  it("should change user password", async () => {
    const response = await request(app).post("/api/auth/register").send({
      name: "Kohn Doe",
      email: "kohn@example.com",
      password: "password123",
      address: "888 Main St",
      phone: "0262791910",
    });
    expect(response.status).toBe(201);
    const accessToken = response.body.tokens.accessToken;
    expect(accessToken).toBeDefined();
    const profileRes = await request(app)
      .patch("/api/users/change-password")
      .set("Authorization", `Bearer ${accessToken}`)
      .send({ currentPassword: "password123", newPassword: "newPassword123" });
    expect(profileRes.status).toBe(200);
    expect(profileRes.body).toHaveProperty("message", "Password updated");
  }); 
});
