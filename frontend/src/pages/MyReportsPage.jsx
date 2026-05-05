import { useEffect, useState } from "react";
import { getMyReports , deleteReport} from "../services/reportService";
import Navbar from "../components/Navbar";
import "./MyReportsPage.css";
import {Navigate } from "react-router-dom";

function MyReportsPage() {
    const user = JSON.parse(localStorage.getItem("user"));

  // 🚫 BLOCK ADMIN HERE
  if (user?.role === "admin") {
    return <Navigate to="/admin" />;
  }

  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchReports = async () => {
    try {
      const data = await getMyReports();
      setReports(data.reports);
    } catch (error) {
      alert(error.response?.data?.message || "Failed to fetch reports");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  const getStatusClass = (status) => {
    if (status === "Pending") return "report-status status-pending";
    if (status === "In Progress") return "report-status status-progress";
    if (status === "Resolved") return "report-status status-resolved";
    return "report-status";
  };

  if (loading) {
    return (
      <div>
        <Navbar />
        <div className="myreports-container">
          <h2 className="myreports-title">My Reports</h2>
          <p>Loading reports...</p>
        </div>
      </div>
    );
  }
  const handleDelete = async (id) => {
  const confirmDelete = window.confirm("Are you sure you want to delete this report?");

  if (!confirmDelete) return;

  try {
    await deleteReport(id);
    alert("Report deleted successfully");
    fetchReports();
  } catch (error) {
    alert(error.response?.data?.message || "Failed to delete report");
  }
};

  return (
    <div>
      <Navbar />

      <div className="myreports-container">
        <h2 className="myreports-title">My Reports</h2>

        {reports.length === 0 ? (
          <p className="myreports-empty">No reports found</p>
        ) : (
          <div className="myreports-grid">
            {reports.map((report) => (
              <div key={report._id} className="report-card">
                <img
                  src={`http://localhost:5000${report.image}`}
                  alt="Waste"
                  className="report-image"
                />

                <p className="report-text">
                  <strong>Description:</strong>{" "}
                  {report.description || "No description"}
                </p>

                <p className="report-text">
                  <strong>Address:</strong> {report.address || "No address"}
                </p>

                <p className="report-text">
                  <strong>Latitude:</strong> {report.latitude}
                </p>

                <p className="report-text">
                  <strong>Longitude:</strong> {report.longitude}
                </p>

                <p className="report-text">
                  <strong>Reward Given:</strong>{" "}
                  {report.rewardGiven ? "Yes" : "No"}
                </p>

                <span className={getStatusClass(report.status)}>
                  {report.status}
                </span>
                
                <br />
                {report.status !== "Resolved" && (
                  <button
                    className="btn-danger"
                    onClick={() => handleDelete(report._id)}
                  >
                    Delete
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
 
}

export default MyReportsPage;