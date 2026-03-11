import {pool} from "../config/db.js";   

import db from '../config/db.js';

/* ======================================================
   CREATE EMPLOYEE
====================================================== */
export const createEmployee = (data) => {
    const { name, email, position, salary } = data;

    const sql = `
        INSERT INTO employees (name, email, position, salary)
        VALUES (?, ?, ?, ?)
    `;

    return new Promise((resolve, reject) => {
        db.query(sql, [name, email, position, salary], (err, result) => {
            if (err) return reject(err);
            resolve(result);
        });
    });
};


/* ======================================================
   GET ALL EMPLOYEES
====================================================== */
export const getAllEmployees = () => {
    const sql = `SELECT * FROM employees ORDER BY id DESC`;

    return new Promise((resolve, reject) => {
        db.query(sql, (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
};


/* ======================================================
   GET EMPLOYEE BY ID
====================================================== */
export const getEmployeeById = (id) => {
    const sql = `SELECT * FROM employees WHERE id = ?`;

    return new Promise((resolve, reject) => {
        db.query(sql, [id], (err, result) => {
            if (err) return reject(err);
            resolve(result[0]); // single record
        });
    });
};


/* ======================================================
   UPDATE EMPLOYEE
====================================================== */
export const updateEmployee = (id, data) => {
    const { name, email, position, salary } = data;

    const sql = `
        UPDATE employees
        SET name = ?, email = ?, position = ?, salary = ?
        WHERE id = ?
    `;

    return new Promise((resolve, reject) => {
        db.query(sql, [name, email, position, salary, id], (err, result) => {
            if (err) return reject(err);
            resolve(result);
        });
    });
};


/* ======================================================
   DELETE EMPLOYEE
====================================================== */
export const deleteEmployee = (id) => {
    const sql = `DELETE FROM employees WHERE id = ?`;

    return new Promise((resolve, reject) => {
        db.query(sql, [id], (err, result) => {
            if (err) return reject(err);
            resolve(result);
        });
    });
};
export default Employee;
