
import { Bell, UserCircle } from "lucide-react";
import "./Navbar.css";

const Navbar = () => {
  const adminData = JSON.parse(
    localStorage.getItem("adminData") || "{}"
  );

  return (
    <header className="admin-navbar">

      <div>
        <h5>Admin Dashboard</h5>
        <p>Welcome back, {adminData.full_name || "Admin"}!</p>
      </div>

      <div className="navbar-profile">
        <button className="notification-btn" aria-label="Notifications">
          <Bell size={20} />
        </button>

        <div className="profile-info">
          <UserCircle size={35} />
          <div>
            <strong>{adminData.full_name || "Admin"}</strong>
            <small>Administrator</small>
          </div>
        </div>
      </div>

    </header>
  );
};

export default Navbar;
