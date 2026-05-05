import { useEffect, useState } from "react";
import {
  getAllReports,
  updateReportStatus,
} from "../services/reportService";
import Navbar from "../components/Navbar";
import "./AdminDashboardPage.css";

function AdminDashboardPage() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchReports = async () => {
    try {
      const data = await getAllReports();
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

  const handleStatusChange = async (id, status) => {
    try {
      await updateReportStatus(id, status);
      alert("Status updated successfully");
      fetchReports();
    } catch (error) {
      alert(error.response?.data?.message || "Update failed");
    }
  };

  const getStatusClass = (status) => {
    if (status === "Pending") return "admin-status status-pending";
    if (status === "In Progress") return "admin-status status-progress";
    if (status === "Resolved") return "admin-status status-resolved";
    return "admin-status";
  };

  if (loading) {
    return (
      <div>
        <Navbar />
        <div className="admin-container">
          <h2 className="admin-title">Admin Dashboard</h2>
          <p>Loading reports...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Navbar />

      <div className="admin-container">
        <h2 className="admin-title">Admin Dashboard</h2>

        {reports.length === 0 ? (
          <p className="admin-empty">No reports found</p>
        ) : (
          <div className="admin-grid">
            {reports.map((report) => (
              <div key={report._id} className="admin-card">
                <img
                  src={`http://localhost:5000${report.image}`}
                  alt="Waste"
                  className="admin-image"
                />

                <p className="admin-text">
                  <strong>User:</strong> {report.user?.name || "N/A"}
                </p>

                <p className="admin-text">
                  <strong>Email:</strong> {report.user?.email || "N/A"}
                </p>

                <p className="admin-text">
                  <strong>Phone:</strong> {report.user?.phone || "N/A"}
                </p>

                <p className="admin-text">
                  <strong>Description:</strong>{" "}
                  {report.description || "No description"}
                </p>

                <p className="admin-text">
                  <strong>Address:</strong> {report.address || "No address"}
                </p>

                <span className={getStatusClass(report.status)}>
                  {report.status}
                </span>

                <select
                  className="admin-select"
                  value={report.status}
                  onChange={(e) =>
                    handleStatusChange(report._id, e.target.value)
                  }
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                </select>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminDashboardPage;