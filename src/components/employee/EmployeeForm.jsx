import { useEffect, useRef, useState } from "react";

const STATES = [
  "West Bengal",
  "Maharashtra",
  "Karnataka",
  "Delhi",
  "Tamil Nadu",
  "Uttar Pradesh",
];

const EmployeeForm = ({ initialData, onSubmit, onClose }) => {
  const fileInputRef = useRef(null);

  const [form, setForm] = useState({
    fullName: "",
    gender: "",
    dob: "",
    state: "",
    isActive: true,
    profileImage: "",
  });

  const [error, setError] = useState("");

  /* ---------------- Prefill on Edit ---------------- */
  useEffect(() => {
    if (initialData) {
      setForm({
        fullName: initialData.fullName || "",
        gender: initialData.gender || "",
        dob: initialData.dob || "",
        state: initialData.state || "",
        isActive: initialData.isActive ?? true,
        profileImage: initialData.profileImage || "",
      });

      // Clear file input on edit load
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  }, [initialData]);

  /* ---------------- Handlers ---------------- */
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setForm((prev) => ({
        ...prev,
        profileImage: reader.result,
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveImage = () => {
    setForm((prev) => ({
      ...prev,
      profileImage: "",
    }));

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (
      !form.fullName.trim() ||
      !form.gender ||
      !form.dob ||
      !form.state
    ) {
      setError("All fields except image are required.");
      return;
    }

    onSubmit(form);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
      <div className="w-full max-w-lg rounded-2xl bg-zinc-950 border border-zinc-800 p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">
            {initialData ? "Edit Employee" : "Add Employee"}
          </h3>
          <button
            onClick={onClose}
            className="text-zinc-400 hover:text-white"
          >
            ✕
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Full Name */}
          <div>
            <label className="text-sm text-zinc-300 block mb-1">
              Full Name
            </label>
            <input
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
              className="w-full rounded-lg bg-zinc-900 border border-zinc-800 px-4 py-2 text-sm focus:ring-2 focus:ring-(--color-primary) outline-none"
            />
          </div>

          {/* Gender */}
          <div>
            <label className="text-sm text-zinc-300 block mb-1">
              Gender
            </label>
            <select
              name="gender"
              value={form.gender}
              onChange={handleChange}
              className="w-full rounded-lg bg-zinc-900 border border-zinc-800 px-4 py-2 text-sm"
            >
              <option value="">Select</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* DOB */}
          <div>
            <label className="text-sm text-zinc-300 block mb-1">
              Date of Birth
            </label>
            <input
              type="date"
              name="dob"
              value={form.dob}
              onChange={handleChange}
              className="w-full rounded-lg bg-zinc-900 border border-zinc-800 px-4 py-2 text-sm"
            />
          </div>

          {/* State */}
          <div>
            <label className="text-sm text-zinc-300 block mb-1">
              State
            </label>
            <select
              name="state"
              value={form.state}
              onChange={handleChange}
              className="w-full rounded-lg bg-zinc-900 border border-zinc-800 px-4 py-2 text-sm"
            >
              <option value="">Select</option>
              {STATES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          {/* Image Upload */}
          <div>
            <label className="text-sm text-zinc-300 block mb-1">
              Profile Image
            </label>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="text-sm text-zinc-400"
            />

            {form.profileImage && (
              <div className="mt-3 flex items-center gap-4">
                <img
                  src={form.profileImage}
                  alt="Preview"
                  className="w-20 h-20 rounded-full object-cover border border-zinc-700"
                />

                <button
                  type="button"
                  onClick={handleRemoveImage}
                  className="text-xs px-3 py-1 rounded-md border border-red-500/30 text-red-400 hover:bg-red-500/10 transition"
                >
                  Remove
                </button>
              </div>
            )}
          </div>

          {/* Active */}
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              name="isActive"
              checked={form.isActive}
              onChange={handleChange}
            />
            <span className="text-sm text-zinc-300">
              Active Employee
            </span>
          </div>

          {/* Error */}
          {error && (
            <p className="text-sm text-red-400">{error}</p>
          )}

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm rounded-lg border border-zinc-700 text-zinc-300 hover:bg-zinc-800"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-5 py-2 text-sm rounded-lg bg---color-primary) hover:bg-(--color-primary-dull) transition"
            >
              {initialData ? "Update" : "Add"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EmployeeForm;
