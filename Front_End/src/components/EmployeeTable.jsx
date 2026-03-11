function EmployeeTable({ employees, onEdit, onDelete }) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-white dark:text-gray-200">
        <thead className="bg-white/20 dark:bg-gray-700/40 backdrop-blur-md">
          <tr>
            <th className="py-3 px-4 text-left">Name</th>
            <th className="py-3 px-4 text-left">Email</th>
            <th className="py-3 px-4 text-left">Position</th>
            <th className="py-3 px-4 text-left">Salary</th>
            <th className="py-3 px-4 text-center">Actions</th>
          </tr>
        </thead>

        <tbody>
          {employees.length === 0 ? (
            <tr>
              <td colSpan="5" className="text-center py-8 opacity-70">
                No employees found.
              </td>
            </tr>
          ) : (
            employees.map((emp) => (
              <tr
                key={emp.id}
                className="border-b border-white/20 hover:bg-white/10 transition"
              >
                <td className="py-3 px-4">{emp.name}</td>
                <td className="py-3 px-4">{emp.email}</td>
                <td className="py-3 px-4">{emp.position}</td>
                <td className="py-3 px-4">${emp.salary}</td>
                <td className="py-3 px-4 text-center space-x-2">
                  <button
                    onClick={() => onEdit(emp)}
                    className="px-3 py-1 rounded-md bg-yellow-400 hover:bg-yellow-500 text-black transition"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => onDelete(emp.id)}
                    className="px-3 py-1 rounded-md bg-red-500 hover:bg-red-600 text-white transition"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default EmployeeTable;