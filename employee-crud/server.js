const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

let employees = [
    { id: 1, name: "Amit", department: "IT", salary: 50000 },
    { id: 2, name: "Neha", department: "HR", salary: 45000 }
];

let nextId = 3;

app.get("/employees", (req, res) => {
    res.status(200).json(employees);
});

app.post("/employees", (req, res) => {
    const { name, department, salary } = req.body;

    const employee = {
        id: nextId++,
        name,
        department,
        salary
    };

    employees.push(employee);
    res.status(201).json(employee);
});

app.put("/employees/:id", (req, res) => {
    const id = Number(req.params.id);
    const employee = employees.find(emp => emp.id === id);

    if (!employee) {
        return res.status(404).json({ message: "Employee not found" });
    }

    const { name, department, salary } = req.body;

    employee.name = name ?? employee.name;
    employee.department = department ?? employee.department;
    employee.salary = salary ?? employee.salary;

    res.status(200).json(employee);
});

app.delete("/employees/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = employees.findIndex(emp => emp.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Employee not found" });
    }

    employees.splice(index, 1);
    res.status(200).json({ message: "Employee deleted successfully" });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});