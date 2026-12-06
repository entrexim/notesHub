import { NavLink } from "react-router-dom";

function Navbar() {
  const linkClass = ({ isActive }) =>
    `px-3 py-2 rounded-lg text-sm font-medium transition ${isActive
      ? "bg-amber-400 text-gray-950 font-semibold"
      : "text-gray-200 hover:bg-gray-800 hover:text-white"
    }`;

  return (
    <header className="fixed top-0 left-0 w-full h-16 bg-gray-900 border-b border-gray-800 z-50">
      <nav className="max-w-6xl mx-auto h-full px-4 flex items-center justify-between">
        <NavLink to="/" className="flex items-center gap-2 text-white font-bold text-lg">
          <img
            src="/src/assets/hero.png"
            alt="Logo"
            className="h-9 w-9 rounded-full object-cover"
          />
          <span>NotesHub</span>
        </NavLink>

        <div className="flex items-center gap-2 sm:gap-4">
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/more_products" className={linkClass}>
            More Notes
          </NavLink>
          <NavLink to="/blogs" className={linkClass}>
            Blogs
          </NavLink>
          <NavLink to="/contact_us" className={linkClass}>
            Contact Us
          </NavLink>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;