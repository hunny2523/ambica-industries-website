import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesDropdownOpen, setIsServicesDropdownOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => {
    if (path === "/" && location.pathname === "/") return true;
    if (path !== "/" && location.pathname.startsWith(path)) return true;
    return false;
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setIsServicesDropdownOpen(false);
  };

  const serviceLinks = [
    { path: "/services/cnc-machining", name: "CNC Machining" },
    { path: "/services/bearing-rings", name: "Bearing Rings" },
    { path: "/services/brake-drums", name: "Brake Drums" },
    { path: "/services/textile-gears", name: "Textile Gears" },
    { path: "/services/job-work", name: "Custom Job Work" },
    { path: "/services/fabrication", name: "Fabrication" },
  ];

  return (
    <nav className="bg-header text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          {/* Logo/Brand */}
          <Link
            to="/"
            className="flex items-center space-x-3"
            onClick={closeMobileMenu}
          >
            <div className="bg-ambica-secondary w-10 h-10 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">A</span>
            </div>
            <div>
              <h1 className="text-xl font-bold">Ambica Industries</h1>
              <p className="text-xs text-opacity-80">Since 1989</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <Link
              to="/"
              className={`hover:text-ambica-secondary transition-colors font-medium ${
                isActive("/") ? "text-ambica-secondary" : ""
              }`}
            >
              Home
            </Link>

            <Link
              to="/about"
              className={`hover:text-ambica-secondary transition-colors font-medium ${
                isActive("/about") ? "text-ambica-secondary" : ""
              }`}
            >
              About
            </Link>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setIsServicesDropdownOpen(true)}
              onMouseLeave={() => setIsServicesDropdownOpen(false)}
            >
              <Link
                to="/services"
                className={`hover:text-ambica-secondary transition-colors font-medium flex items-center ${
                  isActive("/services") ? "text-ambica-secondary" : ""
                }`}
              >
                Services
                <svg
                  className="w-4 h-4 ml-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </Link>

              {/* Dropdown Menu */}
              {isServicesDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-56 bg-white border border-ambica-light rounded-lg shadow-lg py-2">
                  <Link
                    to="/services"
                    className="block px-4 py-2 text-body hover:bg-ambica-background hover:text-ambica-primary transition-colors"
                  >
                    All Services
                  </Link>
                  <div className="border-t border-ambica-light my-2"></div>
                  {serviceLinks.map((service, index) => (
                    <Link
                      key={index}
                      to={service.path}
                      className="block px-4 py-2 text-body hover:bg-ambica-background hover:text-ambica-primary transition-colors"
                    >
                      {service.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/machinery"
              className={`hover:text-ambica-secondary transition-colors font-medium ${
                isActive("/machinery") ? "text-ambica-secondary" : ""
              }`}
            >
              Machinery
            </Link>

            <Link
              to="/industries"
              className={`hover:text-ambica-secondary transition-colors font-medium ${
                isActive("/industries") ? "text-ambica-secondary" : ""
              }`}
            >
              Industries
            </Link>

            <Link
              to="/quality"
              className={`hover:text-ambica-secondary transition-colors font-medium ${
                isActive("/quality") ? "text-ambica-secondary" : ""
              }`}
            >
              Quality
            </Link>

            <Link
              to="/clients"
              className={`hover:text-ambica-secondary transition-colors font-medium ${
                isActive("/clients") ? "text-ambica-secondary" : ""
              }`}
            >
              Clients
            </Link>

            <Link
              to="/contact"
              className={`bg-ambica-secondary hover:bg-opacity-90 text-white px-6 py-2 rounded-lg font-semibold transition-all ${
                isActive("/contact") ? "bg-opacity-90" : ""
              }`}
            >
              Contact
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 rounded-lg hover:bg-ambica-primary hover:bg-opacity-20"
            onClick={toggleMobileMenu}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-white border-opacity-20">
            <div className="space-y-4">
              <Link
                to="/"
                className={`block py-2 hover:text-ambica-secondary transition-colors ${
                  isActive("/") ? "text-ambica-secondary" : ""
                }`}
                onClick={closeMobileMenu}
              >
                Home
              </Link>

              <Link
                to="/about"
                className={`block py-2 hover:text-ambica-secondary transition-colors ${
                  isActive("/about") ? "text-ambica-secondary" : ""
                }`}
                onClick={closeMobileMenu}
              >
                About
              </Link>

              {/* Mobile Services Menu */}
              <div>
                <button
                  className="flex items-center justify-between w-full py-2 hover:text-ambica-secondary transition-colors"
                  onClick={() =>
                    setIsServicesDropdownOpen(!isServicesDropdownOpen)
                  }
                >
                  Services
                  <svg
                    className={`w-4 h-4 transition-transform ${
                      isServicesDropdownOpen ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                {isServicesDropdownOpen && (
                  <div className="ml-4 mt-2 space-y-2">
                    <Link
                      to="/services"
                      className="block py-2 text-sm hover:text-ambica-secondary transition-colors"
                      onClick={closeMobileMenu}
                    >
                      All Services
                    </Link>
                    {serviceLinks.map((service, index) => (
                      <Link
                        key={index}
                        to={service.path}
                        className="block py-2 text-sm hover:text-ambica-secondary transition-colors"
                        onClick={closeMobileMenu}
                      >
                        {service.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                to="/machinery"
                className={`block py-2 hover:text-ambica-secondary transition-colors ${
                  isActive("/machinery") ? "text-ambica-secondary" : ""
                }`}
                onClick={closeMobileMenu}
              >
                Machinery
              </Link>

              <Link
                to="/industries"
                className={`block py-2 hover:text-ambica-secondary transition-colors ${
                  isActive("/industries") ? "text-ambica-secondary" : ""
                }`}
                onClick={closeMobileMenu}
              >
                Industries
              </Link>

              <Link
                to="/quality"
                className={`block py-2 hover:text-ambica-secondary transition-colors ${
                  isActive("/quality") ? "text-ambica-secondary" : ""
                }`}
                onClick={closeMobileMenu}
              >
                Quality
              </Link>

              <Link
                to="/clients"
                className={`block py-2 hover:text-ambica-secondary transition-colors ${
                  isActive("/clients") ? "text-ambica-secondary" : ""
                }`}
                onClick={closeMobileMenu}
              >
                Clients
              </Link>

              <Link
                to="/contact"
                className="block bg-ambica-secondary hover:bg-opacity-90 text-white px-4 py-3 rounded-lg font-semibold transition-all text-center"
                onClick={closeMobileMenu}
              >
                Contact Us
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
