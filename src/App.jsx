import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./components/auth/Login";
import Dashboard from "./components/dashboard/Dashboard";
import ProtectedRoute from "./components/common/ProtectedRoute";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#09090b] text-white">
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />

          {/* Login */}
          <Route
            path="/login"
            element={
              <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-black to-zinc-900">
                <div className="w-full max-w-md rounded-2xl bg-zinc-950 border border-zinc-800 shadow-lg p-8">
                  <Login />
                </div>
              </div>
            }
          />

          {/* Dashboard */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <div className="min-h-screen flex flex-col">
                  {/* Header */}
                  <header className="flex items-center justify-between px-6 py-4 border-b border-zinc-800 bg-zinc-950">
                    <h1 className="text-xl font-semibold tracking-wide text-(--color-primary-dull)">
                      Employee Management Dashboard
                    </h1>

                    <button
                      onClick={() => {
                        localStorage.removeItem("isLoggedIn");
                        window.location.href = "/login";
                      }}
                      className="px-4 py-2 text-sm rounded-lg bg-(--color-primary) hover:bg-(--color-primary-dull) transition"
                    >
                      Logout
                    </button>
                  </header>

                  {/* Main */}
                  <main className="flex-1 p-6 overflow-y-auto no-scrollbar">
                    <Dashboard />
                  </main>

                  {/* Footer */}
                  <footer className="text-center text-xs text-zinc-500 py-4 border-t border-zinc-800 bg-zinc-950">
                    © {new Date().getFullYear()} Employee Dashboard
                  </footer>
                </div>
              </ProtectedRoute>
            }
          />

          {/* 404 */}
          <Route
            path="*"
            element={
              <div className="min-h-screen flex items-center justify-center">
                <h2 className="text-lg text-zinc-500">
                  404 — Page Not Found
                </h2>
              </div>
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
