import { FaUsers, FaBox, FaClipboardList, FaRupeeSign } from "react-icons/fa";

export default function AdminDashboard({ stats }) {
  return (
    <div className="stats-grid">

      <div className="stat-card blue">
        <div className="stat-icon">
          <FaUsers />
        </div>
        <div className="stat-info">
          <p>Total Users</p>
          <h2>{stats?.users || 0}</h2>
        </div>
      </div>

      <div className="stat-card green">
        <div className="stat-icon">
          <FaBox />
        </div>
        <div className="stat-info">
          <p>Total Products</p>
          <h2>{stats?.products || 0}</h2>
        </div>
      </div>

      <div className="stat-card orange">
        <div className="stat-icon">
          <FaClipboardList />
        </div>
        <div className="stat-info">
          <p>Total Orders</p>
          <h2>{stats?.orders || 0}</h2>
        </div>
      </div>

      <div className="stat-card purple">
        <div className="stat-icon">
          <FaRupeeSign />
        </div>
        <div className="stat-info">
          <p>Total Revenue</p>
          <h2>₹{stats?.revenue?.toLocaleString() || 0}</h2>
        </div>
      </div>

    </div>
  );
}
