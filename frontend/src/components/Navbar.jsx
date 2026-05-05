import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">Eco Visit</div>

      <Link to="/dashboard" className="navbar-link">
  Dashboard
</Link>

<Link to="/profile" className="navbar-link">
  Profile
</Link>

{user?.role === "user" && (
  <>
    <Link to="/submit-report" className="navbar-link">
      Submit Report
    </Link>

    <Link to="/my-reports" className="navbar-link">
      My Reports
    </Link>
    <Link to="/rewards" className="navbar-link">
      Rewards
    </Link>
  </>
)}

{user?.role === "admin" && (
  <Link to="/admin" className="navbar-link">
    Admin Dashboard
  </Link>
)}

      <div className="navbar-spacer" />

      <div className="navbar-user">
        {user?.name || "User"} ({user?.role || "user"})
      </div>

      <button onClick={handleLogout} className="navbar-button">
        Logout
      </button>
    </nav>
  );
}

export default Navbar;