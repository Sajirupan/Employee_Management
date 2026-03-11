const db = require('../config/db');

// CREATE Employee
exports.createEmployee = (req, res) => {
    const { name, email, position, salary } = req.body;

    const sql = "INSERT INTO employees (name, email, position, salary) VALUES (?, ?, ?, ?)";
    
    db.query(sql, [name, email, position, salary], (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.status(201).json({ message: "Employee Created Successfully" });
    });
};

// GET All Employees
exports.getEmployees = (req, res) => {
    db.query("SELECT * FROM employees", (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(results);
    });
};

// GET Single Employee
exports.getEmployeeById = (req, res) => {
    const id = req.params.id;

    db.query("SELECT * FROM employees WHERE id = ?", [id], (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (result.length === 0) {
            return res.status(404).json({ message: "Employee Not Found" });
        }
        res.json(result[0]);
    });
};

// UPDATE Employee
exports.updateEmployee = (req, res) => {
    const id = req.params.id;
    const { name, email, position, salary } = req.body;

    const sql = "UPDATE employees SET name=?, email=?, position=?, salary=? WHERE id=?";
    
    db.query(sql, [name, email, position, salary, id], (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json({ message: "Employee Updated Successfully" });
    });
};

// DELETE Employee
exports.deleteEmployee = (req, res) => {
    const id = req.params.id;

    db.query("DELETE FROM employees WHERE id = ?", [id], (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json({ message: "Employee Deleted Successfully" });
    });
};