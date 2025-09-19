import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

// Import images
import bearingImage from "../assets/3-bearings.jpg";
import bearing1 from "../assets/bearing1.jpg";
import img1 from "../assets/img1.webp";
import img2 from "../assets/img2.webp";
import img3 from "../assets/img3.webp";
import img4 from "../assets/img4.webp";
import img5 from "../assets/img5.webp";
import img6 from "../assets/img6.webp";

const Home = () => {
  const [isVisible, setIsVisible] = useState({});

  useEffect(() => {
    // Trigger animations on component mount
    setTimeout(() => setIsVisible({ hero: true }), 100);
    setTimeout(() => setIsVisible((prev) => ({ ...prev, stats: true })), 300);
    setTimeout(
      () => setIsVisible((prev) => ({ ...prev, services: true })),
      500
    );
  }, []);

  const services = [
    {
      title: "CNC Machining",
      description: "Precision CNC turning and milling with advanced machinery",
      image: img1,
      link: "/services/cnc-machining",
    },
    {
      title: "Bearing Rings",
      description: "High-quality bearing rings for industrial applications",
      image: bearingImage,
      link: "/services/bearing-rings",
    },
    {
      title: "Brake Drums",
      description: "Precision brake drums for automotive sector",
      image: img2,
      link: "/services/brake-drums",
    },
    {
      title: "Textile Gears",
      description: "Specialized gears for textile industry machinery",
      image: img3,
      link: "/services/textile-gears",
    },
    {
      title: "Custom Job Work",
      description: "Threading, grooving, boring and custom machining",
      image: img4,
      link: "/services/job-work",
    },
    {
      title: "Fabrication",
      description: "New fabrication unit for diverse industrial needs",
      image: img5,
      link: "/services/fabrication",
    },
  ];

  return (
    <div className="bg-ambica-background min-h-screen">
      {/* Hero Section - Mobile First */}
      <section className="relative gradient-bg-hero text-white mobile-hero overflow-hidden">
        {/* Background Pattern - Responsive */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-4 left-4 w-16 h-16 sm:top-10 sm:left-10 sm:w-32 sm:h-32 border border-white rounded-full animate-pulse-slow"></div>
          <div className="absolute top-20 right-8 w-12 h-12 sm:top-40 sm:right-20 sm:w-20 sm:h-20 border border-white rounded-full animate-float"></div>
          <div className="absolute bottom-10 left-20 w-8 h-8 sm:bottom-20 sm:left-40 sm:w-16 sm:h-16 border border-white rounded-full animate-pulse-slow"></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Hero Content - Mobile Optimized */}
            <div
              className={`text-center lg:text-left order-2 lg:order-1 ${
                isVisible.hero ? "animate-fade-in-left" : "opacity-0"
              }`}
            >
              <h1 className="mobile-text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 sm:mb-6 leading-tight">
                Precision Manufacturing
                <span className="block text-ambica-secondary">Since 1989</span>
              </h1>
              <p className="mobile-text-base sm:text-lg md:text-xl mb-6 sm:mb-8 text-opacity-90 leading-relaxed max-w-lg mx-auto lg:mx-0">
                Professional CNC machining, bearing rings, and industrial
                components with ISO 9001:2000 certification
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start">
                <Link
                  to="/services"
                  className="mobile-btn bg-ambica-secondary hover:bg-opacity-90 hover:scale-105 text-white transition-all duration-300 hover-lift"
                >
                  View Our Capabilities
                </Link>
                <Link
                  to="/contact"
                  className="mobile-btn border-2 border-white text-white hover:bg-white hover:text-ambica-primary transition-all duration-300 hover-lift"
                >
                  Contact Us Today
                </Link>
              </div>
            </div>

            {/* Hero Image - Mobile Optimized */}
            <div
              className={`order-1 lg:order-2 ${
                isVisible.hero ? "animate-fade-in-right" : "opacity-0"
              }`}
            >
              <div className="relative">
                <img
                  src={bearing1}
                  alt="Precision Manufacturing"
                  className="mobile-img h-64 sm:h-80 md:h-96 object-cover shadow-2xl hover-scale"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent rounded-lg sm:rounded-xl md:rounded-2xl"></div>
                <div className="absolute bottom-3 left-3 sm:bottom-6 sm:left-6 text-white">
                  <p className="text-xs sm:text-sm font-semibold">
                    ISO 9001:2000 Certified
                  </p>
                  <p className="text-xs opacity-80 hidden sm:block">
                    Quality Assured Manufacturing
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Stats Section - Mobile First */}
      <section className="mobile-section bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-ambica-background to-white"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div
            className={`grid mobile-grid-2 sm:mobile-grid-2 md:mobile-grid-4 gap-4 sm:gap-6 lg:gap-8 ${
              isVisible.stats ? "animate-fade-in-up" : "opacity-0"
            }`}
          >
            {[
              {
                number: "35+",
                label: "Years Experience",
                delay: "animate-delay-100",
              },
              {
                number: "10+",
                label: "CNC Machines",
                delay: "animate-delay-200",
              },
              {
                number: "ISO",
                label: "9001:2000 Certified",
                delay: "animate-delay-300",
              },
              {
                number: "25K",
                label: "Sq. Ft. Facility",
                delay: "animate-delay-400",
              },
            ].map((stat, index) => (
              <div
                key={index}
                className={`text-center hover-lift mobile-card ${stat.delay}`}
              >
                <div className="bg-white rounded-xl sm:rounded-2xl mobile-padding shadow-lg border border-ambica-light hover:shadow-xl transition-all duration-300">
                  <h3 className="mobile-text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-ambica-primary mb-2 sm:mb-4 animate-pulse-slow">
                    {stat.number}
                  </h3>
                  <p className="text-body font-semibold mobile-text-sm sm:text-base">
                    {stat.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview - Mobile First */}
      <section className="mobile-section bg-ambica-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`text-center mb-12 sm:mb-16 ${
              isVisible.services ? "animate-fade-in-up" : "opacity-0"
            }`}
          >
            <h2 className="text-heading mobile-text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6">
              Our Core Services
            </h2>
            <div className="w-16 sm:w-24 h-1 bg-ambica-secondary mx-auto mb-4 sm:mb-6"></div>
            <p className="text-body mobile-text-base sm:text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
              Specialized manufacturing and machining services for industrial
              applications with cutting-edge technology
            </p>
          </div>

          <div
            className={`grid mobile-grid-1 sm:mobile-grid-1 md:mobile-grid-2 lg:mobile-grid-3 gap-4 sm:gap-6 lg:gap-8 ${
              isVisible.services ? "" : "opacity-0"
            }`}
          >
            {services.map((service, index) => (
              <div
                key={index}
                className={`group bg-white border border-ambica-light mobile-card shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 hover-lift ${
                  isVisible.services ? "animate-fade-in-up" : ""
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-40 sm:h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>

                <div className="mobile-padding">
                  <h3 className="text-heading mobile-text-lg sm:text-xl font-bold mb-3 group-hover:text-ambica-primary transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-body mobile-text-sm sm:text-base mb-4 sm:mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <Link
                    to={service.link}
                    className="mobile-btn inline-flex items-center bg-ambica-secondary hover:bg-opacity-90 text-white transition-all duration-300 hover-scale group-hover:shadow-lg w-full sm:w-auto justify-center"
                  >
                    <span>Learn More</span>
                    <svg
                      className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section - Mobile First */}
      <section className="mobile-section bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            <div className="animate-fade-in-left order-2 lg:order-1">
              <h2 className="text-heading mobile-text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">
                Why Choose Ambica Industries?
              </h2>
              <div className="w-16 sm:w-24 h-1 bg-ambica-secondary mb-4 sm:mb-6"></div>
              <p className="text-body mobile-text-base sm:text-lg mb-6 sm:mb-8 leading-relaxed">
                With over three decades of experience, we deliver precision
                manufacturing solutions that exceed industry standards. Our
                commitment to quality and innovation makes us the preferred
                choice for leading companies.
              </p>

              <div className="space-y-3 sm:space-y-4">
                {[
                  "ISO 9001:2000 Certified Quality Management",
                  "35+ Years of Manufacturing Excellence",
                  "State-of-the-art CNC Technology",
                  "Experienced Technical Team",
                ].map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-center animate-fade-in-left touch-target"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="w-5 h-5 sm:w-6 sm:h-6 bg-ambica-accent rounded-full flex items-center justify-center mr-3 sm:mr-4 flex-shrink-0">
                      <svg
                        className="w-3 h-3 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-body font-medium mobile-text-sm sm:text-base">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="animate-fade-in-right order-1 lg:order-2">
              <div className="relative">
                <img
                  src={img6}
                  alt="Manufacturing Facility"
                  className="mobile-img h-64 sm:h-80 md:h-96 object-cover shadow-2xl"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-ambica-primary/20 to-ambica-secondary/20 rounded-lg sm:rounded-xl md:rounded-2xl"></div>

                {/* Floating Stats - Mobile Optimized */}
                <div className="absolute top-3 right-3 sm:top-6 sm:right-6 bg-white rounded-lg sm:rounded-xl p-2 sm:p-4 shadow-lg animate-float">
                  <div className="text-center">
                    <p className="text-lg sm:text-2xl font-bold text-ambica-primary">
                      18
                    </p>
                    <p className="text-xs text-body">Precision Instruments</p>
                  </div>
                </div>

                <div
                  className="absolute bottom-3 left-3 sm:bottom-6 sm:left-6 bg-white rounded-lg sm:rounded-xl p-2 sm:p-4 shadow-lg animate-float"
                  style={{ animationDelay: "1s" }}
                >
                  <div className="text-center">
                    <p className="text-lg sm:text-2xl font-bold text-ambica-secondary">
                      24/7
                    </p>
                    <p className="text-xs text-body">Production</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section - Mobile First */}
      <section className="mobile-section gradient-bg-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute animate-shimmer w-full h-full"></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="animate-fade-in-up">
            <h2 className="mobile-text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="mobile-text-base sm:text-lg md:text-xl mb-6 sm:mb-8 max-w-2xl mx-auto text-opacity-90">
              Get in touch with our experts for precision manufacturing
              solutions tailored to your specific requirements.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <Link
                to="/contact"
                className="mobile-btn bg-ambica-secondary hover:bg-opacity-90 text-white transition-all duration-300 hover-lift"
              >
                Get Quote
              </Link>
              <Link
                to="/about"
                className="mobile-btn border-2 border-white text-white hover:bg-white hover:text-ambica-primary transition-all duration-300 hover-lift"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
