export default function AdminNavbar() {
  return (
    <nav className="navbar navbar-light bg-white shadow-sm px-4">
      <span className="navbar-brand fw-bold">PhoneVerse Admin</span>

      <button
        className="btn btn-danger btn-sm"
        onClick={() => {
          localStorage.removeItem("token");
          window.location.href = "/login";
        }}
      >
        Logout
      </button>
    </nav>
  );
}
