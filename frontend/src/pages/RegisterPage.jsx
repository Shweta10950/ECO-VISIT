import { useState } from "react";
import { useNavigate, Link, Navigate } from "react-router-dom";
import { registerUser } from "../services/authService";
import "./RegisterPage.css";

function RegisterPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    role: "user", 
  });

  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  if (token) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = await registerUser(formData);

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      alert("Registration successful");
      navigate("/dashboard");
    } catch (error) {
      alert(error.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <h2 className="register-title">Register</h2>

        <form onSubmit={handleSubmit}>
          <div className="register-group">
            <label>Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              className="register-input"
            />
          </div>

          <div className="register-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              className="register-input"
            />
          </div>

          <div className="register-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              className="register-input"
            />
          </div>

          <div className="register-group">
            <label>Phone</label>
            <input
              type="text"
              name="phone"
              placeholder="Enter your phone number"
              value={formData.phone}
              onChange={handleChange}
              className="register-input"
            />
          </div>

          <div className="register-group">
  <label>Role</label>
  <select
    name="role"
    onChange={handleChange}
    className="register-input"
  >
    <option value="user">User</option>
    <option value="admin">Admin</option>
  </select>
</div>



          <button type="submit" className="btn-success">
            Register
          </button>
        </form>

        <p className="register-text">
          Already have an account?{" "}
          <Link to="/" className="register-link">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default RegisterPage;