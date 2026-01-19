import { useEffect, useState } from "react";
import API from "../../services/api";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get("/admin/users")
      .then(res => setUsers(res.data))
      .catch(err => console.error("Failed to load users"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="admin-table-container">
      <div className="p-4 bg-white border-bottom">
        <h5 className="mb-0 fw-bold">User Management</h5>
      </div>

      <div className="table-responsive">
        <table className="table align-middle">
          <thead>
            <tr>
              <th>User Email</th>
              <th>Account Role</th>
              <th className="text-end">Status</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr><td colSpan="3" className="text-center py-5">Loading users...</td></tr>
            ) : users.map(u => (
              <tr key={u._id}>
                <td className="fw-semibold text-dark">{u.email}</td>
                <td>
                  <span className={`badge rounded-pill px-3 py-2 ${u.role === 'admin' ? 'bg-primary-subtle text-primary' : 'bg-light text-muted'}`}>
                    {u.role?.toUpperCase()}
                  </span>
                </td>
                <td className="text-end">
                  {u.isBlocked ? (
                    <span className="badge bg-danger-subtle text-danger px-3 py-2 rounded-pill">Blocked</span>
                  ) : (
                    <span className="badge bg-success-subtle text-success px-3 py-2 rounded-pill">Active</span>
                  )}
                </td>
              </tr>
            ))}
            {!loading && users.length === 0 && (
              <tr>
                <td colSpan="3" className="text-center py-5 text-muted">
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
