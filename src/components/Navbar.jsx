import { NavLink } from "react-router-dom";

const Navbar = () => {
  const linkStyle = ({ isActive }) =>
    isActive
      ? "text-blue-500 font-bold"
      : "text-gray-700 hover:text-blue-500";

  return (
    <nav className="bg-white shadow p-4 flex justify-center gap-6">
      <NavLink to="/" className={linkStyle}>Home</NavLink>
      <NavLink to="/add" className={linkStyle}>Add</NavLink>
      <NavLink to="/view" className={linkStyle}>View</NavLink>
      <NavLink to="/search" className={linkStyle}>Search</NavLink>
      <NavLink to="/delete" className={linkStyle}>Delete</NavLink>
    </nav>
  );
};

export default Navbar;
