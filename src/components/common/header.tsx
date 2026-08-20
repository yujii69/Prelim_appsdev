import { useState } from "react";
import { NavLink } from "react-router";
import { Button } from "@/components/ui/button";

const desktopNavLinkClass = ({ isActive }: { isActive: boolean }) =>
  `text-sm font-medium transition-colors ${
    isActive ? "text-gray-900" : "text-gray-600 hover:text-gray-900"
  }`;

const mobileNavLinkClass = ({ isActive }: { isActive: boolean }) =>
  `flex items-center min-h-[44px] px-4 text-base font-medium border-2 transition-colors ${
    isActive
      ? "bg-amber-300 border-gray-900 text-gray-900"
      : "bg-white border-transparent text-gray-700 hover:border-gray-900"
  }`;

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const closeMenu = () => setIsOpen(false);

  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16">
          {/* Logo / Brand */}
          <div className="flex-shrink-0 min-w-0">
            <NavLink
              to="/"
              className="block text-lg sm:text-xl font-bold text-gray-900 tracking-tight truncate"
              onClick={closeMenu}
            >
              MyPortfolio
            </NavLink>
          </div>

          {/* Desktop / Laptop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <NavLink to="/" className={desktopNavLinkClass}>Home</NavLink>
            <NavLink to="/skills" className={desktopNavLinkClass}>Skills</NavLink>
            <NavLink to="/about" className={desktopNavLinkClass}>About</NavLink>
            <NavLink to="/contact">
              <Button>Contact</Button>
            </NavLink>
          </nav>

          {/* Mobile / Tablet Hamburger Toggle */}
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            className="lg:hidden flex items-center justify-center w-10 h-10 flex-shrink-0 border-2 border-gray-900 text-gray-900 hover:bg-gray-100 active:bg-gray-200 transition-colors"
          >
            {isOpen ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="w-5 h-5">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="w-5 h-5">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Menu Panel */}
      {isOpen && (
        <nav id="mobile-menu" className="lg:hidden border-t-2 border-gray-900 bg-white px-4 py-4 space-y-2">
          <NavLink to="/" className={mobileNavLinkClass} onClick={closeMenu}>Home</NavLink>
          <NavLink to="/skills" className={mobileNavLinkClass} onClick={closeMenu}>Skills</NavLink>
          <NavLink to="/about" className={mobileNavLinkClass} onClick={closeMenu}>About</NavLink>
          <NavLink to="/contact" onClick={closeMenu}>
            <Button variant="primary" className="w-full mt-2">Contact</Button>
          </NavLink>
        </nav>
      )}
    </header>
  );
}