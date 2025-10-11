import { useState } from "react";
import { Link } from "react-router-dom";

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleDropdown = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="bg-white dark:bg-gray-900 sticky w-full z-20 top-0 border-b border-gray-200 dark:border-gray-700 shadow-sm">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo / Brand */}
        <Link
          to="/"
          className="text-xl sm:text-2xl font-semibold text-gray-900 dark:text-white"
        >
          Europeace.org
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 font-medium text-gray-800 dark:text-gray-100">
          <li>
            <Link to="/" className="hover:text-primary transition-colors">
              Hem
            </Link>
          </li>
          <li>
            <Link to="/info" className="hover:text-primary transition-colors">
              Om oss
            </Link>
          </li>
          <li>
            <Link to="/video" className="hover:text-primary transition-colors">
              Video
            </Link>
          </li>
          <li>
            <Link to="/texter" className="hover:text-primary transition-colors">
              Texter
            </Link>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="md:hidden text-gray-600 dark:text-gray-300 focus:outline-none"
          onClick={toggleDropdown}
          aria-label="Toggle menu"
        >
          {isOpen ? (
            // “X” icon
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            // Hamburger icon
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Dropdown */}
      <div
        className={`md:hidden bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 transition-all duration-300 ease-in-out overflow-hidden ${
          isOpen ? "max-h-60 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col items-center py-4 space-y-3 font-medium text-gray-800 dark:text-gray-100">
          <li>
            <Link to="/" onClick={closeMenu} className="hover:text-primary">
              Hem
            </Link>
          </li>
          <li>
            <Link to="/info" onClick={closeMenu} className="hover:text-primary">
              Om oss
            </Link>
          </li>
          <li>
            <Link to="/video" onClick={closeMenu} className="hover:text-primary">
              Video
            </Link>
          </li>
          <li>
            <Link to="/texter" onClick={closeMenu} className="hover:text-primary">
              Texter
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
