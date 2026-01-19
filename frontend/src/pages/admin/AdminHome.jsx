import { useEffect, useState } from "react";
import API from "../../services/api";

export default function AdminHome() {
  const [stats, setStats] = useState({});

  useEffect(() => {
    API.get("/admin/analytics").then(res => setStats(res.data));
  }, []);

  return (
    <div className="row">
      <div className="col-md-3">
        <div className="card text-center p-3 shadow">
          <h5>Users</h5>
          <h3>{stats.users}</h3>
        </div>
      </div>

      <div className="col-md-3">
        <div className="card text-center p-3 shadow">
          <h5>Products</h5>
          <h3>{stats.products}</h3>
        </div>
      </div>

      <div className="col-md-3">
        <div className="card text-center p-3 shadow">
          <h5>Orders</h5>
          <h3>{stats.orders}</h3>
        </div>
      </div>

      <div className="col-md-3">
        <div className="card text-center p-3 shadow">
          <h5>Revenue</h5>
          <h3>₹{stats.revenue}</h3>
        </div>
      </div>
    </div>
  );
}
