import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    // Basic validation
    if (!email.trim() || !password.trim()) {
      setError("Email and password are required.");
      return;
    }

    // Mock authentication
    if (email === "admin@example.com" && password === "admin123") {
      localStorage.setItem("isLoggedIn", "true");
      navigate("/dashboard");
    } else {
      setError("Invalid credentials.");
    }
  };

  return (
    <div className="w-full">
      {/* Title */}
      <h2 className="text-2xl font-semibold text-center mb-2">
        Welcome Back
      </h2>
      <p className="text-sm text-zinc-400 text-center mb-6">
        Sign in to continue to the dashboard
      </p>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Email */}
        <div>
          <label className="block text-sm mb-1 text-zinc-300">
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@example.com"
            className="w-full rounded-lg bg-zinc-900 border border-zinc-800 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {/* Password */}
        <div>
          <label className="block text-sm mb-1 text-zinc-300">
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="admin123"
            className="w-full rounded-lg bg-zinc-900 border border-zinc-800 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {/* Error */}
        {error && (
          <p className="text-sm text-red-400">{error}</p>
        )}

        {/* Submit */}
        <button
          type="submit"
          className="w-full mt-4 rounded-lg bg-(--color-primary) hover:bg-(--color-primary-dull) transition px-4 py-2 text-sm font-medium"
        >
          Login
        </button>
      </form>

      {/* Hint */}
      <p className="text-xs text-zinc-500 text-center mt-6">
        Demo credentials: <br />
        <span className="text-zinc-400">
          admin@example.com / admin123
        </span>
      </p>
    </div>
  );
};

export default Login;
