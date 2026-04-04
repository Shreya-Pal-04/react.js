import { Link, useNavigate } from "react-router-dom";
import { auth } from "../services/firebase";

function Navbar() {
  const nav = useNavigate();
  const user = auth.currentUser;

  const handleLogout = () => {
    auth.signOut();
    nav("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
      <Link className="navbar-brand fw-bold" to="/">🛒 MyStore</Link>

      <div className="ms-auto d-flex gap-3">
        {!user ? (
          <>
            <Link className="btn btn-outline-light" to="/login">Login</Link>
            <Link className="btn btn-warning" to="/register">Register</Link>
          </>
        ) : (
          <>
            <Link className="btn btn-success" to="/add">+ Add Product</Link>
            <button className="btn btn-danger" onClick={handleLogout}>Logout</button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;