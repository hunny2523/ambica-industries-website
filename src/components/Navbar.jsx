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
    <>
      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={closeMobileMenu}
        />
      )}
      
      <nav className="bg-header text-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-3 sm:py-4">
            <Link
              to="/"
              className="flex items-center space-x-2 sm:space-x-3 touch-target z-60"
              onClick={closeMobileMenu}
            >
              <div className="bg-ambica-secondary w-8 h-8 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg sm:text-xl">A</span>
              </div>
              <div>
                <h1 className="text-base sm:text-xl font-bold leading-tight">
                  Ambica Industries
                </h1>
                <p className="text-xs text-opacity-80 hidden sm:block">
                  Since 1989
                </p>
              </div>
            </Link>

            <div className="hidden lg:flex items-center space-x-6 xl:space-x-8">
              <Link
                to="/"
                className={`hover:text-ambica-secondary transition-colors font-medium touch-target ${
                  isActive("/") ? "text-ambica-secondary" : ""
                }`}
              >
                Home
              </Link>

              <Link
                to="/about"
                className={`hover:text-ambica-secondary transition-colors font-medium touch-target ${
                  isActive("/about") ? "text-ambica-secondary" : ""
                }`}
              >
                About
              </Link>

              <div
                className="relative"
                onMouseEnter={() => setIsServicesDropdownOpen(true)}
                onMouseLeave={() => setIsServicesDropdownOpen(false)}
              >
                <Link
                  to="/services"
                  className={`hover:text-ambica-secondary transition-colors font-medium flex items-center touch-target ${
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

                {isServicesDropdownOpen && (
                  <div className="absolute top-full left-0 mt-2 w-56 bg-white border border-ambica-light rounded-lg shadow-lg py-2 z-50">
                    <Link
                      to="/services"
                      className="block px-4 py-2 text-body hover:bg-ambica-background hover:text-ambica-primary transition-colors touch-target"
                    >
                      All Services
                    </Link>
                    <div className="border-t border-ambica-light my-2"></div>
                    {serviceLinks.map((service, index) => (
                      <Link
                        key={index}
                        to={service.path}
                        className="block px-4 py-2 text-body hover:bg-ambica-background hover:text-ambica-primary transition-colors touch-target"
                      >
                        {service.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                to="/machinery"
                className={`hover:text-ambica-secondary transition-colors font-medium touch-target ${
                  isActive("/machinery") ? "text-ambica-secondary" : ""
                }`}
              >
                Machinery
              </Link>

              <Link
                to="/industries"
                className={`hover:text-ambica-secondary transition-colors font-medium touch-target ${
                  isActive("/industries") ? "text-ambica-secondary" : ""
                }`}
              >
                Industries
              </Link>

              <Link
                to="/quality"
                className={`hover:text-ambica-secondary transition-colors font-medium touch-target ${
                  isActive("/quality") ? "text-ambica-secondary" : ""
                }`}
              >
                Quality
              </Link>

              <Link
                to="/clients"
                className={`hover:text-ambica-secondary transition-colors font-medium touch-target ${
                  isActive("/clients") ? "text-ambica-secondary" : ""
                }`}
              >
                Clients
              </Link>

              <Link
                to="/contact"
                className={`bg-ambica-secondary hover:bg-opacity-90 text-white px-4 xl:px-6 py-2 rounded-lg font-semibold transition-all touch-target ${
                  isActive("/contact") ? "bg-opacity-90" : ""
                }`}
              >
                Contact
              </Link>
            </div>

            <button
              className="lg:hidden p-3 -mr-3 rounded-lg hover:bg-ambica-primary hover:bg-opacity-20 transition-colors touch-target z-60 relative"
              onClick={toggleMobileMenu}
              aria-label="Toggle mobile menu"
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

          {isMobileMenuOpen && (
            <div className="lg:hidden pb-4 border-t border-white border-opacity-20 bg-header relative z-50">
              <div className="space-y-1 pt-4 px-4">
                <Link
                  to="/"
                  className={`block py-3 px-4 hover:text-ambica-secondary transition-colors touch-target rounded-lg hover:bg-white hover:bg-opacity-10 text-base font-medium ${
                    isActive("/")
                      ? "text-ambica-secondary bg-white bg-opacity-10"
                      : ""
                  }`}
                  onClick={closeMobileMenu}
                >
                  Home
                </Link>

                <Link
                  to="/about"
                  className={`block py-3 px-4 hover:text-ambica-secondary transition-colors touch-target rounded-lg hover:bg-white hover:bg-opacity-10 text-base font-medium ${
                    isActive("/about")
                      ? "text-ambica-secondary bg-white bg-opacity-10"
                      : ""
                  }`}
                  onClick={closeMobileMenu}
                >
                  About
                </Link>

                <div>
                  <button
                    className="flex items-center justify-between w-full py-3 px-4 hover:text-ambica-secondary transition-colors touch-target rounded-lg hover:bg-white hover:bg-opacity-10 text-base font-medium"
                    onClick={() =>
                      setIsServicesDropdownOpen(!isServicesDropdownOpen)
                    }
                    aria-label="Toggle services menu"
                  >
                    <span>Services</span>
                    <svg
                      className={`w-5 h-5 transition-transform ${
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
                    <div className="ml-4 mt-2 space-y-1 pb-2 bg-black bg-opacity-10 rounded-lg px-2">
                      <Link
                        to="/services"
                        className="block py-2 px-3 text-sm hover:text-ambica-secondary transition-colors touch-target rounded-lg hover:bg-white hover:bg-opacity-10"
                        onClick={closeMobileMenu}
                      >
                        All Services
                      </Link>
                      <div className="border-t border-white border-opacity-20 my-2"></div>
                      {serviceLinks.map((service, index) => (
                        <Link
                          key={index}
                          to={service.path}
                          className="block py-2 px-3 text-sm hover:text-ambica-secondary transition-colors touch-target rounded-lg hover:bg-white hover:bg-opacity-10"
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
                  className={`block py-3 px-4 hover:text-ambica-secondary transition-colors touch-target rounded-lg hover:bg-white hover:bg-opacity-10 text-base font-medium ${
                    isActive("/machinery")
                      ? "text-ambica-secondary bg-white bg-opacity-10"
                      : ""
                  }`}
                  onClick={closeMobileMenu}
                >
                  Machinery
                </Link>

                <Link
                  to="/industries"
                  className={`block py-3 px-4 hover:text-ambica-secondary transition-colors touch-target rounded-lg hover:bg-white hover:bg-opacity-10 text-base font-medium ${
                    isActive("/industries")
                      ? "text-ambica-secondary bg-white bg-opacity-10"
                      : ""
                  }`}
                  onClick={closeMobileMenu}
                >
                  Industries
                </Link>

                <Link
                  to="/quality"
                  className={`block py-3 px-4 hover:text-ambica-secondary transition-colors touch-target rounded-lg hover:bg-white hover:bg-opacity-10 text-base font-medium ${
                    isActive("/quality")
                      ? "text-ambica-secondary bg-white bg-opacity-10"
                      : ""
                  }`}
                  onClick={closeMobileMenu}
                >
                  Quality
                </Link>

                <Link
                  to="/clients"
                  className={`block py-3 px-4 hover:text-ambica-secondary transition-colors touch-target rounded-lg hover:bg-white hover:bg-opacity-10 text-base font-medium ${
                    isActive("/clients")
                      ? "text-ambica-secondary bg-white bg-opacity-10"
                      : ""
                  }`}
                  onClick={closeMobileMenu}
                >
                  Clients
                </Link>

                <div className="pt-3 px-4">
                  <Link
                    to="/contact"
                    className="block bg-ambica-secondary hover:bg-opacity-90 text-white px-4 py-3 rounded-lg font-semibold transition-all text-center touch-target"
                    onClick={closeMobileMenu}
                  >
                    Contact Us
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>
    </>
  );
};

export default Navbar;
