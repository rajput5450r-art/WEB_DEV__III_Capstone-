import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { post } from "../api.js";
import { useAuth } from "../context/AuthContext.jsx";

function Login() {
  const { saveLogin } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await post("/auth/login", form);
      saveLogin(data);
      navigate("/" + data.user.role);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="card auth-card">
      <h1>Welcome back</h1>
      <p className="subtitle">Log in to manage your listings, saved homes and enquiries.</p>
      {error && <p className="error">{error}</p>}
      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <label htmlFor="login-email">Email</label>
          <input
            type="email"
            id="login-email"
            name="email"
            value={form.email}
            onChange={handleChange}
          />
        </div>
        <div className="form-row">
          <label htmlFor="login-password">Password</label>
          <input
            type="password"
            id="login-password"
            name="password"
            value={form.password}
            onChange={handleChange}
          />
        </div>
        <button type="submit">Login</button>
      </form>
      <p className="auth-switch">
        New to RentEasy? <Link to="/register">Create an account</Link>
      </p>
    </div>
  );
}

export default Login;
