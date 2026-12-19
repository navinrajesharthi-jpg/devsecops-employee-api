const request = require("supertest");
const app = require("../src/server");

describe("Employee API Tests", () => {

  test("Health check should return UP", async () => {
    const response = await request(app).get("/health");

    expect(response.statusCode).toBe(200);
    expect(response.body.status).toBe("UP");
  });

  test("Get all employees", async () => {
    const response = await request(app).get("/employees");

    expect(response.statusCode).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  test("Get employee by ID", async () => {
    const response = await request(app).get("/employees/1");

    expect(response.statusCode).toBe(200);
    expect(response.body.name).toBe("Naveen");
  });

  test("Return 404 for missing employee", async () => {
    const response = await request(app).get("/employees/999");

    expect(response.statusCode).toBe(404);
  });

  test("Add new employee", async () => {
    const response = await request(app)
      .post("/employees")
      .send({
        name: "Kumar",
        department: "Cloud",
        role: "DevOps Engineer"
      });

    expect(response.statusCode).toBe(201);
    expect(response.body.name).toBe("Kumar");
  });

  test("Reject invalid employee", async () => {
    const response = await request(app)
      .post("/employees")
      .send({
        name: ""
      });

    expect(response.statusCode).toBe(400);
  });

});
