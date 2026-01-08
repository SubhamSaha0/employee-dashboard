import EmployeeRow from "../employee/EmployeeRow";

const EmployeeTable = ({
  employees,
  onEdit,
  onDelete,
  onToggleStatus,
}) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="w-full overflow-x-auto rounded-xl border border-zinc-800 bg-zinc-950">
      {/* Table Header */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-zinc-800">
        <h3 className="text-sm font-medium text-zinc-300">
          Employee List
        </h3>

        <button
          onClick={handlePrint}
          className="text-xs px-3 py-1.5 rounded-md border border-zinc-700 text-zinc-300 hover:bg-zinc-800 transition"
        >
          Print
        </button>
      </div>

      {/* Table */}
      <table className="w-full text-sm">
        <thead className="bg-zinc-900 text-zinc-400">
          <tr>
            <th className="px-4 py-3 text-left">ID</th>
            <th className="px-4 py-3 text-left">Profile</th>
            <th className="px-4 py-3 text-left">Full Name</th>
            <th className="px-4 py-3 text-left">Gender</th>
            <th className="px-4 py-3 text-left">DOB</th>
            <th className="px-4 py-3 text-left">State</th>
            <th className="px-4 py-3 text-left">Status</th>
            <th className="px-4 py-3 text-right">Actions</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((employee) => (
            <EmployeeRow
              key={employee.id}
              employee={employee}
              onEdit={onEdit}
              onDelete={onDelete}
              onToggleStatus={onToggleStatus}
            />
          ))}
        </tbody>
      </table>

      {/* Empty State */}
      {employees.length === 0 && (
        <div className="py-10 text-center text-zinc-500 text-sm">
          No employees to display.
        </div>
      )}
    </div>
  );
};

export default EmployeeTable;
