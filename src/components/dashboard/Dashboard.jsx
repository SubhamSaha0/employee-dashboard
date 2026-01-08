import { useState } from "react";
import useEmployees from "../../hooks/useEmployees";
import SummaryCards from "./SummaryCards";
import EmployeeTable from "./EmployeeTable";
import EmployeeForm from "../employee/EmployeeForm";
import Loader from "../common/Loader";

const Dashboard = () => {
  const {
    employees,
    loading,
    addEmployee,
    updateEmployee,
    deleteEmployee,
    toggleStatus,
    filterEmployees,
    totalCount,
    activeCount,
    inactiveCount,
  } = useEmployees();

  /* ---------------- UI State ---------------- */
  const [showForm, setShowForm] = useState(false);
  const [editEmployee, setEditEmployee] = useState(null);

  const [search, setSearch] = useState("");
  const [gender, setGender] = useState("all");
  const [status, setStatus] = useState("all");

  /* ---------------- Derived Data ---------------- */
  const filteredEmployees = filterEmployees({
    search,
    gender,
    status,
  });

  /* ---------------- Handlers ---------------- */
  const handleAddClick = () => {
    setEditEmployee(null);
    setShowForm(true);
  };

  const handleEditClick = (employee) => {
    setEditEmployee(employee);
    setShowForm(true);
  };

  const handleFormSubmit = (data) => {
    if (editEmployee) {
      updateEmployee(editEmployee.id, data);
    } else {
      addEmployee(data);
    }
    setShowForm(false);
    setEditEmployee(null);
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="space-y-6">
      {/* ---------------- Summary ---------------- */}
      <SummaryCards
        total={totalCount}
        active={activeCount}
        inactive={inactiveCount}
      />

      {/* ---------------- Controls ---------------- */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        {/* Search & Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            placeholder="Search by name"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-4 py-2 text-sm rounded-lg bg-zinc-900 border border-zinc-800 focus:outline-none focus:ring-2 focus:ring-(--color-primary)"
          />

          <select
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            className="px-4 py-2 text-sm rounded-lg bg-zinc-900 border border-zinc-800"
          >
            <option value="all">All Genders</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="px-4 py-2 text-sm rounded-lg bg-zinc-900 border border-zinc-800"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>

        {/* Add Button */}
        <button
          onClick={handleAddClick}
          className="px-5 py-2 text-sm rounded-lg bg-(--color-primary) hover:bg-(--color-primary-dull) transition"
        >
          + Add Employee
        </button>
      </div>

      {/* ---------------- Table ---------------- */}
      <EmployeeTable
        employees={filteredEmployees}
        onEdit={handleEditClick}
        onDelete={deleteEmployee}
        onToggleStatus={toggleStatus}
      />

      {/* ---------------- Form Modal ---------------- */}
      {showForm && (
        <EmployeeForm
          initialData={editEmployee}
          onSubmit={handleFormSubmit}
          onClose={() => {
            setShowForm(false);
            setEditEmployee(null);
          }}
        />
      )}
    </div>
  );
};

export default Dashboard;
