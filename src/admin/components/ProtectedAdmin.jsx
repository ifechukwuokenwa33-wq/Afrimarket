import React, { useEffect, useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";

const DEMO_PASSWORD = "admin123";
const STORAGE_KEY = "afrimarket_admin_session";

export default function ProtectedAdmin() {
  const navigate = useNavigate();
  const [unlocked, setUnlocked] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      const session = sessionStorage.getItem(STORAGE_KEY);
      if (session === "true") setUnlocked(true);
    } catch {
      // ignore storage access failures
    }
  }, []);

  const handleLogin = (event) => {
    event.preventDefault();
    if (password === DEMO_PASSWORD) {
      try { sessionStorage.setItem(STORAGE_KEY, "true"); } catch { /* ignore */ }
      setUnlocked(true);
      setError("");
    } else {
      setError("Incorrect admin password.");
    }
  };

  const handleLogout = () => {
    try { sessionStorage.removeItem(STORAGE_KEY); } catch { /* ignore */ }
    setUnlocked(false);
    setPassword("");
    navigate("/", { replace: true });
  };

  if (!unlocked) {
    return (
      <div className="admin-login">
        <form className="admin-login-form" onSubmit={handleLogin}>
          <p className="eyebrow">ADMIN ACCESS</p>
          <h2>Sign in to Afrimarket Admin</h2>
          <p className="admin-login-note">Demo password: <code>admin123</code></p>
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="form-field">
            <label htmlFor="admin-password">Password</label>
            <input id="admin-password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          <button type="submit">Enter Admin</button>
        </form>
      </div>
    );
  }

  return (
    <>
      <div className="admin-logout-bar">
        <span>Signed in as Admin</span>
        <button type="button" className="admin-logout-btn" onClick={handleLogout}>Sign out</button>
      </div>
      <Outlet />
    </>
  );
}
