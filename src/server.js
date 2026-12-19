const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Sample employee data
const employees = [
  {
    id: 1,
    name: "Naveen",
    department: "DevOps",
    role: "Cloud Engineer"
  },
  {
    id: 2,
    name: "Arun",
    department: "IT",
    role: "System Engineer"
  }
];

// Health check
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "UP",
    message: "Employee API is running"
  });
});

// Get all employees
app.get("/employees", (req, res) => {
  res.status(200).json(employees);
});

// Get employee by ID
app.get("/employees/:id", (req, res) => {
  const employee = employees.find(
    (emp) => emp.id === Number(req.params.id)
  );

  if (!employee) {
    return res.status(404).json({
      message: "Employee not found"
    });
  }

  res.status(200).json(employee);
});

// Add employee
app.post("/employees", (req, res) => {
  const { name, department, role } = req.body;

  if (
    typeof name !== "string" || !name.trim() ||
    typeof department !== "string" || !department.trim() ||
    typeof role !== "string" || !role.trim()
  ) {
    return res.status(400).json({
      message: "Valid name, department and role are required"
    });
  }

  const employee = {
    id: employees.length
      ? Math.max(...employees.map((emp) => emp.id)) + 1
      : 1,
    name: name.trim(),
    department: department.trim(),
    role: role.trim()
  };

  employees.push(employee);

  res.status(201).json(employee);
});

// Export app for testing
module.exports = app;

// Start server only when executed directly
if (require.main === module) {
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Employee API running on port ${PORT}`);
  });
}
