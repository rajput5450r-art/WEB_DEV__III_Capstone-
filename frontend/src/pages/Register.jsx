import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { post } from "../api.js";
import { useAuth } from "../context/AuthContext.jsx";

function Register() {
  const { saveLogin } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "tenant" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await post("/auth/register", form);
      saveLogin(data);
      navigate("/" + data.user.role);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="card auth-card">
      <h1>Create your account</h1>
      <p className="subtitle">
        Join as a tenant to find a home, or as an owner to list yours.
      </p>
      {error && <p className="error">{error}</p>}
      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <label htmlFor="reg-name">Name</label>
          <input id="reg-name" name="name" value={form.name} onChange={handleChange} />
        </div>
        <div className="form-row">
          <label htmlFor="reg-email">Email</label>
          <input
            type="email"
            id="reg-email"
            name="email"
            value={form.email}
            onChange={handleChange}
          />
        </div>
        <div className="form-row">
          <label htmlFor="reg-password">Password</label>
          <input
            type="password"
            id="reg-password"
            name="password"
            value={form.password}
            onChange={handleChange}
          />
        </div>
        <div className="form-row">
          <label htmlFor="reg-role">I am a</label>
          <select id="reg-role" name="role" value={form.role} onChange={handleChange}>
            <option value="tenant">Tenant - looking for a place</option>
            <option value="owner">Owner - listing a place</option>
          </select>
        </div>
        <button type="submit">Register</button>
      </form>
      <p className="auth-switch">
        Already have an account? <Link to="/login">Log in</Link>
      </p>
      <p className="auth-switch">
        Admin accounts are created by the seed script, not here.
      </p>
    </div>
  );
}

export default Register;
