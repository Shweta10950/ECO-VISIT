import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import api from "../services/api";
import "./RewardsPage.css";

function RewardsPage() {
  const storedUser = JSON.parse(localStorage.getItem("user"));

  if (storedUser?.role === "admin") {
    return <Navigate to="/admin" replace />;
  }

  const [user, setUser] = useState(null);
  const [reports, setReports] = useState([]);

  useEffect(() => {
    const fetchRewards = async () => {
      try {
        const profileRes = await api.get("/users/me");
        const reportsRes = await api.get("/reports/my");

        setUser(profileRes.data.user);
        setReports(reportsRes.data.reports || []);
      } catch (error) {
        alert(error.response?.data?.message || "Failed to load rewards");
      }
    };

    fetchRewards();
  }, []);

  const resolvedReports = reports.filter(
    (report) => report.status === "Resolved" && report.rewardGiven
  );

  return (
    <div>
      <Navbar />

      <div className="rewards-container">
        <h2 className="rewards-title">My Rewards</h2>

        <div className="rewards-card">
          <h3>Total Reward Points</h3>
          <p className="reward-points">{user?.rewardPoints || 0}</p>
        </div>

        <h3 className="rewards-subtitle">Reward History</h3>

        {resolvedReports.length === 0 ? (
          <p>No rewards earned yet.</p>
        ) : (
          resolvedReports.map((report) => (
            <div key={report._id} className="reward-history-card">
              <p>
                <strong>Report:</strong>{" "}
                {report.description || "Waste report"}
              </p>
              <p>
                <strong>Status:</strong> {report.status}
              </p>
              <p>
                <strong>Reward:</strong> +10 points
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default RewardsPage;