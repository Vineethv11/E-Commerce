import { useState } from "react";
import Navbar from "../components/Navbar";
import API from "../services/api";
import { getUser } from "../utils/auth";

export default function Profile() {
  const user = getUser();

  const [name, setName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone || "");
  const [msg, setMsg] = useState("");

  const updateProfile = async (e) => {
    e.preventDefault();

    try {
      const res = await API.put("/auth/profile", { name, phone });

      localStorage.setItem("user", JSON.stringify(res.data.user));
      setMsg("Profile updated successfully");
    } catch {
      setMsg("Failed to update profile");
    }
  };

  return (
    <>
      <Navbar />

      <div className="container mt-4">
        <h4>My Profile</h4>

        <form className="col-md-6 mt-3" onSubmit={updateProfile}>
          {msg && <div className="alert alert-info">{msg}</div>}

          <div className="mb-3">
            <label>Name</label>
            <input
              className="form-control"
              value={name}
              onChange={e => setName(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label>Email</label>
            <input className="form-control" value={user.email} disabled />
          </div>

          <div className="mb-3">
            <label>Phone</label>
            <input
              className="form-control"
              value={phone}
              onChange={e => setPhone(e.target.value)}
            />
          </div>

          <button className="btn btn-primary">Save Changes</button>
        </form>
      </div>
    </>
  );
}
