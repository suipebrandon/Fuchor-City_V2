/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Admin from "./pages/Admin";
import {
  Menu,
  X,
  CalendarDays,
  Phone,
  Home as HomeIcon,
  LayoutDashboard,
  MessageCircle,
  Facebook,
  Twitter,
  Music2,
  Sun,
  Moon,
} from "lucide-react";

function Navbar({
  darkMode,
  toggleDarkMode,
}: {
  darkMode: boolean;
  toggleDarkMode: () => void;
}) {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="bg-white dark:bg-primary-black text-gray-900 dark:text-white shadow-lg sticky top-0 z-50 transition-colors border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex justify-center flex-col">
              <span className="font-display font-bold text-2xl tracking-tighter text-primary-gold leading-none">
                Fuchor City
              </span>
              <span className="font-display font-medium text-sm text-gray-500 dark:text-gray-400 uppercase tracking-widest hidden sm:block mt-0.5">
                Guest House
              </span>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <a
              href="/#about"
              className="text-gray-700 dark:text-gray-100 hover:text-primary-gold dark:hover:text-primary-gold transition-colors font-medium"
            >
              The House
            </a>
            <a
              href="/#host"
              className="text-gray-700 dark:text-gray-100 hover:text-primary-gold dark:hover:text-primary-gold transition-colors font-medium"
            >
              The Host
            </a>
            <a
              href="/#amenities"
              className="text-gray-700 dark:text-gray-100 hover:text-primary-gold dark:hover:text-primary-gold transition-colors font-medium"
            >
              Amenities
            </a>
            <a
              href="/#gallery"
              className="text-gray-700 dark:text-gray-100 hover:text-primary-gold dark:hover:text-primary-gold transition-colors font-medium"
            >
              Gallery
            </a>
            <a
              href="/#book"
              className="bg-primary-gold text-primary-black px-6 py-2 rounded-full font-bold hover:bg-yellow-400 transition-colors shadow-md animate-pulse hover:animate-none"
            >
              Book Now
            </a>
            <Link
              to="/admin"
              className="text-gray-500 dark:text-gray-300 hover:text-primary-black dark:hover:text-white transition-colors"
              title="Admin Portal"
            >
              <LayoutDashboard size={20} />
            </Link>
            <button
              onClick={toggleDarkMode}
              className="text-gray-500 dark:text-gray-300 hover:text-primary-black dark:hover:text-white transition-colors"
              title="Toggle Theme"
              aria-label="Toggle Theme"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>

          <div className="md:hidden flex items-center space-x-4">
            <button
              onClick={toggleDarkMode}
              className="text-gray-700 dark:text-gray-100 hover:text-primary-gold focus:outline-none"
              aria-label="Toggle Theme"
            >
              {darkMode ? <Sun size={24} /> : <Moon size={24} />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 dark:text-gray-100 hover:text-primary-gold focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white/95 dark:bg-primary-black/95 backdrop-blur border-t border-gray-200 dark:border-gray-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a
              href="/#about"
              className="block px-3 py-2 text-base font-medium text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-dark-gray hover:text-primary-gold"
              onClick={() => setIsOpen(false)}
            >
              The House
            </a>
            <a
              href="/#host"
              className="block px-3 py-2 text-base font-medium text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-dark-gray hover:text-primary-gold"
              onClick={() => setIsOpen(false)}
            >
              The Host
            </a>
            <a
              href="/#amenities"
              className="block px-3 py-2 text-base font-medium text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-dark-gray hover:text-primary-gold"
              onClick={() => setIsOpen(false)}
            >
              Amenities
            </a>
            <a
              href="/#gallery"
              className="block px-3 py-2 text-base font-medium text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-dark-gray hover:text-primary-gold"
              onClick={() => setIsOpen(false)}
            >
              Gallery
            </a>
            <Link
              to="/admin"
              className="block px-3 py-2 text-base font-medium text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-dark-gray hover:text-primary-gold"
            >
              Admin Dashboard
            </Link>
            <a
              href="/#book"
              className="block px-3 py-2 mt-4 text-base font-bold text-primary-black bg-primary-gold text-center rounded-lg"
            >
              Book Now
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

export default function App() {
  const [darkMode, setDarkMode] = React.useState(() => {
    const saved = localStorage.getItem("theme");
    // Default to dark mode based on Fuchor's preference if none saved
    return saved ? saved === "dark" : true;
  });

  React.useEffect(() => {
    localStorage.setItem("theme", darkMode ? "dark" : "light");
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  return (
    <Router>
      <div className="min-h-screen bg-off-white dark:bg-rich-black dark:text-gray-100 flex flex-col font-sans transition-colors">
        <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </main>

        <footer className="bg-white dark:bg-primary-black border-t border-gray-200 dark:border-gray-800 text-gray-900 dark:text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <h3 className="font-display font-bold text-2xl text-primary-gold mb-4">
                Fuchor City
              </h3>
              <p className="text-gray-600 dark:text-gray-400 max-w-md mb-6">
                Your Peaceful Luxury Home in Buea, Cameroon. Experience calm,
                class, and true convenience.
              </p>
              <div className="flex items-center space-x-4">
                <a
                  href="https://facebook.com/WsMachine"
                  target="_blank"
                  rel="noreferrer"
                  className="text-primary-gold hover:text-[#1877F2] dark:hover:text-[#1877F2] transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook size={24} />
                </a>
                <a
                  href="https://x.com/Fuchor1"
                  target="_blank"
                  rel="noreferrer"
                  className="text-primary-gold hover:text-black dark:hover:text-white transition-colors"
                  title="X (Twitter)"
                  aria-label="X (Twitter)"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
                    <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
                  </svg>
                </a>
                <a
                  href="https://tiktok.com/@lekeakadestiny1"
                  target="_blank"
                  rel="noreferrer"
                  className="text-primary-gold hover:text-black dark:hover:text-white transition-colors"
                  title="TikTok"
                  aria-label="TikTok"
                >
                  <Music2 size={24} />
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-display font-semibold text-lg mb-4">
                Contact Us
              </h4>
              <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                <li className="flex items-center">
                  <Phone size={16} className="mr-2 text-primary-gold" /> +237
                  653 207 528
                </li>
                <li className="flex items-center">
                  <Phone size={16} className="mr-2 text-primary-gold" /> +237
                  678 835 225
                </li>
                <li className="flex items-center">
                  <HomeIcon size={16} className="mr-2 text-primary-gold" />{" "}
                  Chief Street, Bomaka, Buea
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-display font-semibold text-lg mb-4">
                Quick Links
              </h4>
              <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                <li>
                  <a
                    href="/#book"
                    className="hover:text-primary-gold transition-colors"
                  >
                    Book a Stay
                  </a>
                </li>
                <li>
                  <a
                    href="/#about"
                    className="hover:text-primary-gold transition-colors"
                  >
                    House Rules
                  </a>
                </li>
                <li>
                  <Link
                    to="/admin"
                    className="hover:text-primary-gold transition-colors"
                  >
                    Host Login
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-200 dark:border-gray-800 mt-12 pt-8 text-center text-gray-500 text-sm flex flex-col sm:flex-row justify-center items-center gap-2">
            <span>&copy; {new Date().getFullYear()} Fuchor City Guest House. All rights reserved.</span>
            <span className="hidden sm:inline">|</span>
            <span>Developed by BDTech</span>
          </div>
        </footer>

        {/* Floating WhatsApp Button */}
        <a
          href="https://wa.me/237653207528"
          target="_blank"
          rel="noreferrer"
          className="fixed bottom-6 right-6 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:bg-[#1da851] hover:scale-110 transition-all z-50 flex items-center justify-center group"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle size={28} />
          <span className="absolute right-full mr-4 bg-white text-gray-800 text-sm font-semibold px-3 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-lg">
            Chat with us
          </span>
        </a>
      </div>
    </Router>
  );
}
