import { useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";

const STORAGE_KEY = "employees";

const useEmployees = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  /* ---------------- Load from localStorage ---------------- */
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      setEmployees(JSON.parse(stored));
    }
    setLoading(false);
  }, []);

  /* ---------------- Persist to localStorage ---------------- */
  useEffect(() => {
    if (!loading) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(employees));
    }
  }, [employees, loading]);

  /* ---------------- Add Employee ---------------- */
  const addEmployee = (data) => {
    const newEmployee = {
      id: uuidv4(),
      ...data,
      isActive: data.isActive ?? true,
      createdAt: Date.now(),
    };

    setEmployees((prev) => [...prev, newEmployee]);
  };

  /* ---------------- Update Employee ---------------- */
  const updateEmployee = (id, updatedData) => {
    setEmployees((prev) =>
      prev.map((emp) =>
        emp.id === id ? { ...emp, ...updatedData } : emp
      )
    );
  };

  /* ---------------- Delete Employee ---------------- */
  const deleteEmployee = (id) => {
    setEmployees((prev) => prev.filter((emp) => emp.id !== id));
  };

  /* ---------------- Toggle Active Status ---------------- */
  const toggleStatus = (id) => {
    setEmployees((prev) =>
      prev.map((emp) =>
        emp.id === id ? { ...emp, isActive: !emp.isActive } : emp
      )
    );
  };

  /* ---------------- Search & Filter ---------------- */
  const filterEmployees = ({
    search = "",
    gender = "all",
    status = "all",
  }) => {
    return employees
      .filter((emp) =>
        emp.fullName.toLowerCase().includes(search.toLowerCase())
      )
      .filter((emp) =>
        gender === "all" ? true : emp.gender === gender
      )
      .filter((emp) =>
        status === "all"
          ? true
          : status === "active"
          ? emp.isActive
          : !emp.isActive
      );
  };

  /* ---------------- Dashboard Stats ---------------- */
  const totalCount = employees.length;
  const activeCount = employees.filter((e) => e.isActive).length;
  const inactiveCount = totalCount - activeCount;

  return {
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
  };
};

export default useEmployees;
