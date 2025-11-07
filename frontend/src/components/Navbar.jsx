import React, { useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: "Tickets", path: "/" },
    { name: "Summary", path: "/summary" },
    { name: "History", path: "/history" },
    { name: "Settings", path: "/settings" },
  ];

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2 text-2xl md:text-3xl font-extrabold tracking-wide">
          <span className="text-3xl md:text-4xl">🏞️</span>
          <span className="text-blue-600 uppercase">Skating Park</span>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-lg font-medium">
          {navItems.map((item) => (
            <li key={item.name}>
              <a
                href={item.path}
                className="text-gray-700 hover:text-blue-600 transition-colors duration-200"
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-blue-600 hover:text-blue-800 transition-colors duration-200"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      <div
        className={`md:hidden bg-blue-600 text-white transition-all duration-300 overflow-hidden ${
          isOpen ? "max-h-60 py-3" : "max-h-0 py-0"
        }`}
      >
        <ul className="flex flex-col gap-3 px-6 text-base font-medium">
          {navItems.map((item) => (
            <li key={item.name}>
              <a
                href={item.path}
                className="block py-2 hover:text-yellow-300 transition duration-200"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
