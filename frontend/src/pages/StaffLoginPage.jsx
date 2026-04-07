import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiClient } from "../api/client";
import { useAuth } from "../context/AuthContext";

function StaffLoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({
    email: "staff@example.com",
    password: "Staff@123"
  });
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    try {
      const result = await apiClient.request("/staff/login", {
        method: "POST",
        body: JSON.stringify(form)
      });

      login("staff", result);
      navigate("/staff/dashboard");
    } catch (requestError) {
      setError(requestError.message);
    }
  };

  return (
    <div className="shell auth-shell">
      <form className="auth-card staff-card" onSubmit={handleSubmit}>
        <p className="eyebrow">Staff Area</p>
        <h1>Staff Login</h1>
        <label>
          Email
          <input
            value={form.email}
            onChange={(event) => setForm({ ...form, email: event.target.value })}
          />
        </label>
        <label>
          Password
          <input
            type="password"
            value={form.password}
            onChange={(event) => setForm({ ...form, password: event.target.value })}
          />
        </label>
        {error ? <p className="error-text">{error}</p> : null}
        <button className="primary-btn" type="submit">
          Login Staff
        </button>
        <Link className="text-link" to="/customer/login">
          Chuyen sang dang nhap customer
        </Link>
      </form>
    </div>
  );
}

export default StaffLoginPage;
