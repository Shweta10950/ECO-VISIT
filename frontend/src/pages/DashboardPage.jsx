import Navbar from "../components/Navbar";
import "./DashboardPage.css";

function DashboardPage() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div>
      <Navbar />

      <div className="dashboard-container">
        <h2 className="dashboard-title">Dashboard</h2>
        <p className="dashboard-subtitle">
          Welcome back, {user?.name || "User"}.
        </p>

        <div className="dashboard-grid">
          <div className="dashboard-card">
            <h3>Name</h3>
            <p>{user?.name || "N/A"}</p>
          </div>

          <div className="dashboard-card">
            <h3>Email</h3>
            <p>{user?.email || "N/A"}</p>
          </div>

          <div className="dashboard-card">
            <h3>Role</h3>
            <p>{user?.role || "user"}</p>
          </div>

          <div className="dashboard-card">
            <h3>Reward Points</h3>
            <p>{user?.rewardPoints ?? 0}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;