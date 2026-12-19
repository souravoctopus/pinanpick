
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  CalendarCheck,
  Users,
  MessageSquare,
  UserCog,
  Settings,
  LogOut,
  MapPin,
} from "lucide-react";
import "./Sidebar.css";

const Sidebar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminData");
    navigate("/login");
  };

  const menuItems = [
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "Tour Packages", path: "/packages", icon: Package },
    { name: "Bookings", path: "/bookings", icon: CalendarCheck },
    { name: "Customers", path: "/customers", icon: Users },
    { name: "Messages", path: "/messages", icon: MessageSquare },
    { name: "Admin Users", path: "/admin-users", icon: UserCog },
    { name: "Settings", path: "/settings", icon: Settings },
  ];

  return (
    <aside className="admin-sidebar">

      <div className="sidebar-logo">
        <h3>PINEN<span>PICK</span></h3>
        <p><MapPin size={13} /> Admin Panel</p>
      </div>

      <div className="sidebar-menu">
        <p className="sidebar-label">MAIN MENU</p>

        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? "active" : ""}`
              }
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </div>

      <div className="sidebar-bottom">
        <button onClick={handleLogout} className="sidebar-logout">
          <LogOut size={19} />
          <span>Logout</span>
        </button>
      </div>

    </aside>
  );
};

export default Sidebar;
