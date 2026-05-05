import { useState } from "react";
import { createReport } from "../services/reportService";
import Navbar from "../components/Navbar";
import "./SubmitReportPage.css";
import { Navigate } from "react-router-dom";

function SubmitReportPage() {

    const user = JSON.parse(localStorage.getItem("user"));

  // 🚫 BLOCK ADMIN HERE
  if (user?.role === "admin") {
    return <Navigate to="/admin" />;
  }

  const [form, setForm] = useState({
    description: "",
    latitude: "",
    longitude: "",
    address: "",
  });

  const [image, setImage] = useState(null);

  const getLocation = () => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setForm({
          ...form,
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
      },
      () => {
        alert("Location access denied");
      }
    );
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleImage = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = new FormData();

      data.append("image", image);
      data.append("description", form.description);
      data.append("latitude", form.latitude);
      data.append("longitude", form.longitude);
      data.append("address", form.address);

      await createReport(data);

      alert("Report submitted successfully");
    } catch (error) {
      alert(error.response?.data?.message || "Error submitting report");
    }
  };

  return (
    <div>
      <Navbar />

      <div className="submit-container">
        <div className="submit-card">
          <h2 className="submit-title">Submit Waste Report</h2>

          <form onSubmit={handleSubmit}>
            <input
              type="file"
              onChange={handleImage}
              className="submit-file"
            />

            <div className="submit-group">
              <label>Description</label>
              <input
                type="text"
                name="description"
                placeholder="Enter description"
                onChange={handleChange}
                className="submit-input"
              />
            </div>

            <div className="submit-group">
              <label>Address</label>
              <input
                type="text"
                name="address"
                placeholder="Enter address"
                onChange={handleChange}
                className="submit-input"
              />
            </div>

            <button
              type="button"
              onClick={getLocation}
              className="location-button"
            >
              Get Location
            </button>

            <div className="location-text">
              <p>Latitude: {form.latitude}</p>
              <p>Longitude: {form.longitude}</p>
            </div>

            <button type="submit" className="btn-primary">
              Submit Report
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default SubmitReportPage;