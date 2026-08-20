import { NavLink } from "react-router";

export function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
          <p className="text-xs sm:text-sm text-gray-500 text-center sm:text-left">
            © {new Date().getFullYear()} Paulo Sumalinog. All rights reserved.
          </p>

          <nav className="flex items-center flex-wrap justify-center gap-x-4 gap-y-2 sm:gap-x-6">
            <NavLink to="/" className="text-xs sm:text-sm text-gray-600 hover:text-gray-900 transition-colors">Home</NavLink>
            <NavLink to="/about" className="text-xs sm:text-sm text-gray-600 hover:text-gray-900 transition-colors">About</NavLink>
            <NavLink to="/skills" className="text-xs sm:text-sm text-gray-600 hover:text-gray-900 transition-colors">Skills</NavLink>
            <NavLink to="/contact" className="text-xs sm:text-sm text-gray-600 hover:text-gray-900 transition-colors">Contact</NavLink>
          </nav>
        </div>
      </div>
    </footer>
  );
}