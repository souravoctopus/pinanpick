
import {
  Package,
  CalendarCheck,
  Users,
  MessageSquare,
  TrendingUp,
  Eye,
} from "lucide-react";

import AdminLayout from "../layouts/AdminLayout";
import "./Dashboard.css";

const Dashboard = () => {

  // Temporary sample data.
  // Later we will fetch these values from PostgreSQL API.

  const stats = [
    {
      title: "Total Packages",
      value: "24",
      icon: Package,
      color: "green",
      growth: "+12%",
    },
    {
      title: "Total Bookings",
      value: "156",
      icon: CalendarCheck,
      color: "blue",
      growth: "+18%",
    },
    {
      title: "Total Customers",
      value: "120",
      icon: Users,
      color: "orange",
      growth: "+10%",
    },
    {
      title: "Total Enquiries",
      value: "45",
      icon: MessageSquare,
      color: "purple",
      growth: "+8%",
    },
  ];

  const bookings = [
    {
      id: "PP001",
      name: "Rahul Sharma",
      package: "Darjeeling Tour",
      date: "18 Dec 2026",
      amount: "₹12,500",
      status: "Confirmed",
    },
    {
      id: "PP002",
      name: "Priya Das",
      package: "Sikkim Tour",
      date: "17 Dec 2026",
      amount: "₹18,000",
      status: "Pending",
    },
    {
      id: "PP003",
      name: "Amit Roy",
      package: "Dooars Tour",
      date: "16 Dec 2026",
      amount: "₹9,500",
      status: "Confirmed",
    },
    {
      id: "PP004",
      name: "Sneha Paul",
      package: "Kashmir Tour",
      date: "15 Dec 2026",
      amount: "₹25,000",
      status: "Cancelled",
    },
  ];

  return (
    <AdminLayout>

      <div className="dashboard-page">

        {/* Page Heading */}
        <div className="dashboard-heading">
          <div>
            <h3>Dashboard Overview</h3>
            <p>Here's what's happening with your business today.</p>
          </div>

          <span className="dashboard-date">
            December 2026
          </span>
        </div>

        {/* Statistics */}
        <div className="row g-4 mb-4">

          {stats.map((item, index) => {
            const Icon = item.icon;

            return (
              <div className="col-xl-3 col-md-6" key={index}>
                <div className="dashboard-stat-card">

                  <div className={`stat-icon ${item.color}`}>
                    <Icon size={23} />
                  </div>

                  <div className="stat-details">
                    <p>{item.title}</p>
                    <h3>{item.value}</h3>
                  </div>

                  <div className="stat-growth">
                    <TrendingUp size={14} />
                    {item.growth}
                  </div>

                </div>
              </div>
            );
          })}

        </div>

        {/* Booking Overview */}
        <div className="row g-4 mb-4">

          <div className="col-lg-8">
            <div className="dashboard-box">

              <div className="box-heading">
                <div>
                  <h5>Booking Overview</h5>
                  <p>Monthly booking statistics</p>
                </div>
                <select className="form-select">
                  <option>2026</option>
                  <option>2025</option>
                </select>
              </div>

              <div className="booking-chart">
                {[
                  ["Jan", 35],
                  ["Feb", 55],
                  ["Mar", 45],
                  ["Apr", 75],
                  ["May", 60],
                  ["Jun", 90],
                  ["Jul", 65],
                  ["Aug", 80],
                  ["Sep", 50],
                  ["Oct", 70],
                  ["Nov", 85],
                  ["Dec", 95],
                ].map(([month, height]) => (
                  <div className="chart-column" key={month}>
                    <div
                      className="chart-bar"
                      style={{ height: `${height}%` }}
                    />
                    <span>{month}</span>
                  </div>
                ))}
              </div>

            </div>
          </div>

          <div className="col-lg-4">
            <div className="dashboard-box quick-summary">

              <h5>Booking Summary</h5>
              <p>Current booking status</p>

              <div className="summary-item">
                <span>Confirmed</span>
                <strong>98</strong>
              </div>

              <div className="summary-progress">
                <div style={{ width: "75%" }} />
              </div>

              <div className="summary-item">
                <span>Pending</span>
                <strong>38</strong>
              </div>

              <div className="summary-progress pending">
                <div style={{ width: "45%" }} />
              </div>

              <div className="summary-item">
                <span>Cancelled</span>
                <strong>20</strong>
              </div>

              <div className="summary-progress cancelled">
                <div style={{ width: "25%" }} />
              </div>

            </div>
          </div>

        </div>

        {/* Recent Bookings */}
        <div className="dashboard-box">

          <div className="box-heading">
            <div>
              <h5>Recent Bookings</h5>
              <p>Latest customer booking information</p>
            </div>

            <button className="view-all-btn">
              <Eye size={16} />
              View All
            </button>
          </div>

          <div className="table-responsive">
            <table className="table dashboard-table">

              <thead>
                <tr>
                  <th>Booking ID</th>
                  <th>Customer</th>
                  <th>Package</th>
                  <th>Booking Date</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {bookings.map((booking) => (
                  <tr key={booking.id}>

                    <td>{booking.id}</td>
                    <td>{booking.name}</td>
                    <td>{booking.package}</td>
                    <td>{booking.date}</td>
                    <td>{booking.amount}</td>

                    <td>
                      <span
                        className={`booking-status ${booking.status.toLowerCase()}`}
                      >
                        {booking.status}
                      </span>
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>
          </div>

        </div>

      </div>

    </AdminLayout>
  );
};

export default Dashboard;
