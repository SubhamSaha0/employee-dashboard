import { useState } from "react";
import ConfirmModal from "../common/ConfirmModal";

const EmployeeRow = ({
  employee,
  onEdit,
  onDelete,
  onToggleStatus,
}) => {
  const [showConfirm, setShowConfirm] = useState(false);

  const {
    id,
    fullName,
    gender,
    dob,
    state,
    isActive,
    profileImage,
  } = employee;

  return (
    <>
      <tr className="border-b border-zinc-800 hover:bg-zinc-900 transition">
        {/* ID */}
        <td className="px-4 py-3 text-zinc-400 text-xs">
          {id.slice(0, 8)}
        </td>

        {/* Profile */}
        <td className="px-4 py-3">
          <img
            src={profileImage || "https://media.istockphoto.com/id/587805156/vector/profile-picture-vector-illustration.jpg?s=2048x2048&w=is&k=20&c=QjqBIsnahW5txrKJeIqLq53-b1PeYuSlG-zTAD1xsu4="}
            alt={fullName}
            className="w-10 h-10 rounded-full object-cover border border-zinc-700"
          />
        </td>

        {/* Name */}
        <td className="px-4 py-3 font-medium">
          {fullName}
        </td>

        {/* Gender */}
        <td className="px-4 py-3 text-zinc-300">
          {gender}
        </td>

        {/* DOB */}
        <td className="px-4 py-3 text-zinc-300">
          {dob}
        </td>

        {/* State */}
        <td className="px-4 py-3 text-zinc-300">
          {state}
        </td>

        {/* Status */}
        <td className="px-4 py-3">
          <button
            onClick={() => onToggleStatus(id)}
            className={`px-3 py-1 text-xs rounded-full font-medium transition ${
              isActive
                ? "bg-green-500/10 text-green-400 border border-green-500/20"
                : "bg-red-500/10 text-red-400 border border-red-500/20"
            }`}
          >
            {isActive ? "Active" : "Inactive"}
          </button>
        </td>

        {/* Actions */}
        <td className="px-4 py-3 text-right space-x-2">
          <button
            onClick={() => onEdit(employee)}
            className="text-xs px-3 py-1 rounded-md border border-zinc-700 text-zinc-300 hover:bg-zinc-800 transition"
          >
            Edit
          </button>

          <button
            onClick={() => setShowConfirm(true)}
            className="text-xs px-3 py-1 rounded-md border border-red-500/30 text-red-400 hover:bg-red-500/10 transition"
          >
            Delete
          </button>
        </td>
      </tr>

      {/* Confirm Delete Modal */}
      {showConfirm && (
        <ConfirmModal
          title="Delete Employee"
          message="This action cannot be undone. Are you sure?"
          confirmText="Delete"
          onCancel={() => setShowConfirm(false)}
          onConfirm={() => {
            onDelete(id);
            setShowConfirm(false);
          }}
        />
      )}
    </>
  );
};

export default EmployeeRow;
