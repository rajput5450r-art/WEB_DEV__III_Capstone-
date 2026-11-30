import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="brand">
        Rent<span>Easy</span>
      </Link>
      <div className="nav-links">
        <NavLink to="/" end>
          Browse
        </NavLink>
        {user && <NavLink to={"/" + user.role}>Dashboard</NavLink>}
        {user && user.role === "owner" && (
          <NavLink to="/add">Add Property</NavLink>
        )}
      </div>
      <div className="nav-links spacer">
        {user && (
          <>
            <span className={"role-badge " + user.role}>{user.role}</span>
            <button className="btn-outline" onClick={handleLogout}>
              Logout ({user.name})
            </button>
          </>
        )}
        {!user && (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register" className="btn">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
