const express = require('express');
const cors = require('cors');
require('dotenv').config();

const employeeRoutes = require('./Routes/employeeRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/employees', employeeRoutes);

app.get('/', (req, res) => {
    res.send("Employee Management System API Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});