import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span></span> Atishay's Flight App
      </div>
      <div className="navbar-links">
        <NavLink to="/" className={({ isActive }) => isActive ? "active" : ""}>All Flights</NavLink>
        <NavLink to="/add" className={({ isActive }) => isActive ? "active" : ""}>Add Flight</NavLink>
        <NavLink to="/search/code" className={({ isActive }) => isActive ? "active" : ""}>By Code</NavLink>
        <NavLink to="/search/carrier" className={({ isActive }) => isActive ? "active" : ""}>By Carrier</NavLink>
        <NavLink to="/search/route" className={({ isActive }) => isActive ? "active" : ""}>By Route</NavLink>
        <NavLink to="/search/price" className={({ isActive }) => isActive ? "active" : ""}>By Price</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
