import { useState } from "react";
import EmployeeTable from "../components/EmployeeTable";
import EmployeeModal from "../components/EmployeeModal";

function Dashboard() {
  const [employees, setEmployees] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  const handleSave = (employee) => {
    if (editingEmployee) {
      setEmployees((prev) =>
        prev.map((emp) =>
          emp.id === editingEmployee.id ? { ...employee, id: emp.id } : emp
        )
      );
    } else {
      setEmployees((prev) => [...prev, { ...employee, id: Date.now() }]);
    }

    setIsOpen(false);
    setEditingEmployee(null);
  };

  const handleEdit = (employee) => {
    setEditingEmployee(employee);
    setIsOpen(true);
  };

  const handleDelete = (id) => {
    setEmployees((prev) => prev.filter((emp) => emp.id !== id));
  };

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen transition-all duration-500 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-6">

        {/* Glass Card */}
        <div className="max-w-6xl mx-auto backdrop-blur-lg bg-white/30 dark:bg-gray-800/40 border border-white/20 shadow-2xl rounded-3xl p-8 transition">

          {/* Header */}
          <div className="flex justify-between items-center mb-8 flex-col sm:flex-row gap-4">
            <h1 className="text-3xl font-bold text-white dark:text-gray-200 tracking-wide">
              Employee Manager
            </h1>

            <div className="flex gap-3">

              {/* Dark Mode Toggle */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="px-4 py-2 rounded-lg bg-black/30 text-white hover:bg-black/50 transition"
              >
                {darkMode ? "☀ Light" : "🌙 Dark"}
              </button>

              {/* Add Button */}
              <button
                onClick={() => setIsOpen(true)}
                className="px-5 py-2 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium hover:scale-105 transition transform"
              >
                + Add Employee
              </button>
            </div>
          </div>

          <EmployeeTable
            employees={employees}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </div>

        {isOpen && (
          <EmployeeModal
            onClose={() => {
              setIsOpen(false);
              setEditingEmployee(null);
            }}
            onSave={handleSave}
            editingEmployee={editingEmployee}
            darkMode={darkMode}
          />
        )}
      </div>
    </div>
  );
}

export default Dashboard;