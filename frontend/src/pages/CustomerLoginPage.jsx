import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiClient } from "../api/client";
import { useAuth } from "../context/AuthContext";

function CustomerLoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({
    email: "customer@example.com",
    password: "Customer@123"
  });
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    try {
      const result = await apiClient.request("/customer/login", {
        method: "POST",
        body: JSON.stringify(form)
      });

      login("customer", result);
      navigate("/customer/dashboard");
    } catch (requestError) {
      setError(requestError.message);
    }
  };

  return (
    <div className="shell auth-shell">
      <form className="auth-card" onSubmit={handleSubmit}>
        <p className="eyebrow">Customer Area</p>
        <h1>Customer Login</h1>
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
          Login Customer
        </button>
        <Link className="text-link" to="/staff/login">
          Chuyen sang dang nhap staff
        </Link>
      </form>
    </div>
  );
}

export default CustomerLoginPage;
