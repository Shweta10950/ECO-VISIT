import Navbar from "../components/Navbar";
import "./ProfilePage.css";

function ProfilePage() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div>
      <Navbar />

      <div className="profile-container">
        <h2 className="profile-title">My Profile</h2>

        <div className="profile-card">
          <p><strong>Name:</strong> {user?.name}</p>
          <p><strong>Email:</strong> {user?.email}</p>
          <p><strong>Phone:</strong> {user?.phone}</p>
          <p><strong>Role:</strong> {user?.role}</p>
          <p><strong>Reward Points:</strong> {user?.rewardPoints}</p>
        </div>
      </div>
    </div>
  );
}

export default ProfilePage;