// =======================================
// FILE: client/src/components/Navbar.jsx
// =======================================

import { Link, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav style={{ background: "#111827", padding: "15px" }}>
      <div
        className="container"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}
      >
        <Link to="/" style={{ color: "white", fontWeight: "bold" }}>
          AI Resume Analyzer
        </Link>

        <div style={{ display: "flex", gap: "15px" }}>
          {user ? (
            <>
              <Link to="/dashboard" style={{ color: "white" }}>Dashboard</Link>
              <Link to="/upload" style={{ color: "white" }}>Upload</Link>
              <Link to="/profile" style={{ color: "white" }}>Profile</Link>
              <button
                onClick={handleLogout}
                style={{
                  width: "auto",
                  padding: "8px 14px",
                  background: "#dc2626"
                }}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" style={{ color: "white" }}>Login</Link>
              <Link to="/register" style={{ color: "white" }}>Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;