import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

// Import images
import img1 from "../assets/img1.webp";
import img2 from "../assets/img2.webp";
import img3 from "../assets/img3.webp";
import img4 from "../assets/img4.webp";
import img5 from "../assets/img5.webp";
import img6 from "../assets/img6.webp";
import bearingImage from "../assets/3-bearings.jpg";
import bearing1 from "../assets/bearing1.jpg";

const Services = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setIsVisible(true), 200);
  }, []);

  const services = [
    {
      title: "CNC Machining",
      description:
        "Precision CNC turning and milling services with 10+ advanced machines including TL-20, DX-100, DX-200, TL-165, TL-250, and DX-350 models.",
      link: "/services/cnc-machining",
      image: img1,
      category: "machining",
      features: [
        "Precision Turning",
        "Complex Geometries",
        "High Volume Production",
        "Quality Assurance",
      ],
      icon: "⚙️",
    },
    {
      title: "Bearing Rings",
      description:
        "High-quality bearing rings manufactured to precise specifications for various industrial applications and automotive sectors.",
      link: "/services/bearing-rings",
      image: bearingImage,
      category: "products",
      features: [
        "Custom Specifications",
        "Industrial Grade",
        "Precision Manufacturing",
        "Quality Testing",
      ],
      icon: "🔧",
    },
    {
      title: "Brake Drums",
      description:
        "Precision-manufactured brake drums for automotive applications with strict quality control and dimensional accuracy.",
      link: "/services/brake-drums",
      image: img2,
      category: "products",
      features: [
        "Automotive Grade",
        "Dimensional Accuracy",
        "Heat Treatment",
        "Surface Finishing",
      ],
      icon: "🚗",
    },
    {
      title: "Textile Gears",
      description:
        "Specialized gears designed and manufactured for textile industry machinery with precision engineering.",
      link: "/services/textile-gears",
      image: img3,
      category: "products",
      features: [
        "Textile Industry",
        "Custom Design",
        "Precision Engineering",
        "Durability Focus",
      ],
      icon: "🧵",
    },
    {
      title: "Custom Job Work",
      description:
        "Comprehensive job work services including threading, grooving, boring, and other custom machining operations.",
      link: "/services/job-work",
      image: img4,
      category: "services",
      features: [
        "Threading Operations",
        "Grooving Services",
        "Boring Work",
        "Custom Solutions",
      ],
      icon: "🔩",
    },
    {
      title: "Fabrication",
      description:
        "New fabrication unit offering comprehensive fabrication services for diverse industrial manufacturing needs.",
      link: "/services/fabrication",
      image: img5,
      category: "services",
      features: [
        "Structural Fabrication",
        "Custom Assembly",
        "Welding Services",
        "Industrial Solutions",
      ],
      icon: "🏗️",
    },
  ];

  const filteredServices =
    activeFilter === "all"
      ? services
      : services.filter((service) => service.category === activeFilter);

  const filterButtons = [
    { key: "all", label: "All Services", icon: "🏭" },
    { key: "machining", label: "Machining", icon: "⚙️" },
    { key: "products", label: "Products", icon: "🔧" },
    { key: "services", label: "Services", icon: "🛠️" },
  ];

  return (
    <div className="bg-ambica-background min-h-screen py-16">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div
          className={`text-center mb-16 ${
            isVisible ? "animate-fade-in-up" : "opacity-0"
          }`}
        >
          <h1 className="text-heading text-5xl md:text-6xl font-bold mb-6">
            Our Services
          </h1>
          <div className="w-24 h-1 bg-ambica-secondary mx-auto mb-6"></div>
          <p className="text-body text-xl max-w-4xl mx-auto leading-relaxed">
            Comprehensive manufacturing and machining services backed by 35+
            years of experience and ISO 9001:2000 certification
          </p>
        </div>

        {/* Service Filters */}
        <div
          className={`flex flex-wrap justify-center gap-4 mb-12 ${
            isVisible ? "animate-fade-in-up" : "opacity-0"
          }`}
          style={{ animationDelay: "0.2s" }}
        >
          {filterButtons.map((filter) => (
            <button
              key={filter.key}
              onClick={() => setActiveFilter(filter.key)}
              className={`flex items-center px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover-lift ${
                activeFilter === filter.key
                  ? "bg-ambica-primary text-white shadow-lg"
                  : "bg-white text-body border border-ambica-light hover:border-ambica-primary hover:text-ambica-primary"
              }`}
            >
              <span className="mr-2">{filter.icon}</span>
              {filter.label}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {filteredServices.map((service, index) => (
            <div
              key={service.title}
              className={`group bg-white border border-ambica-light rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 hover-lift ${
                isVisible ? "animate-fade-in-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${index * 0.1 + 0.4}s` }}
            >
              {/* Service Image */}
              <div className="relative overflow-hidden h-48">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <div className="absolute top-4 left-4">
                  <div className="bg-white/20 backdrop-blur-sm rounded-full w-12 h-12 flex items-center justify-center text-2xl">
                    {service.icon}
                  </div>
                </div>
                <div className="absolute bottom-4 left-4 text-white">
                  <span className="text-sm font-semibold bg-ambica-secondary px-3 py-1 rounded-full">
                    {service.category.charAt(0).toUpperCase() +
                      service.category.slice(1)}
                  </span>
                </div>
              </div>

              {/* Service Content */}
              <div className="p-6">
                <h3 className="text-heading text-xl font-bold mb-3 group-hover:text-ambica-primary transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-body mb-6 leading-relaxed line-clamp-3">
                  {service.description}
                </p>

                {/* Features */}
                <div className="mb-6">
                  <h4 className="text-heading font-semibold mb-3 text-sm uppercase tracking-wide">
                    Key Features:
                  </h4>
                  <div className="grid grid-cols-2 gap-2">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center text-sm">
                        <div className="w-2 h-2 bg-ambica-secondary rounded-full mr-2 flex-shrink-0"></div>
                        <span className="text-body">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA Button */}
                <Link
                  to={service.link}
                  className="inline-flex items-center justify-center w-full bg-gradient-to-r from-ambica-secondary to-ambica-secondary/80 hover:from-ambica-secondary/90 hover:to-ambica-secondary text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover-scale group-hover:shadow-lg"
                >
                  Learn More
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

        {/* Capabilities Section */}
        <div
          className={`bg-white border border-ambica-light rounded-2xl shadow-xl p-8 mb-16 ${
            isVisible ? "animate-fade-in-up" : "opacity-0"
          }`}
          style={{ animationDelay: "0.8s" }}
        >
          <div className="text-center mb-12">
            <h2 className="text-heading text-3xl font-bold mb-4">
              Why Choose Ambica Industries?
            </h2>
            <div className="w-24 h-1 bg-ambica-secondary mx-auto mb-4"></div>
            <p className="text-body text-lg">
              Our commitment to quality and precision sets us apart in the
              industry
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: "ISO",
                title: "ISO Certified",
                desc: "9001:2000 Quality Management System",
                color: "bg-ambica-primary",
              },
              {
                icon: "35+",
                title: "Years Experience",
                desc: "Established since 1989",
                color: "bg-ambica-secondary",
              },
              {
                icon: "10+",
                title: "CNC Machines",
                desc: "Advanced machinery and equipment",
                color: "bg-ambica-accent",
              },
              {
                icon: "24/7",
                title: "Quality Focus",
                desc: "Continuous quality monitoring",
                color: "bg-ambica-primary",
              },
            ].map((item, index) => (
              <div key={index} className="text-center group hover-lift">
                <div
                  className={`${item.color} text-white w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 animate-pulse-slow`}
                >
                  <span className="text-lg font-bold">{item.icon}</span>
                </div>
                <h3 className="text-heading font-bold mb-2 group-hover:text-ambica-primary transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-body text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Process Section */}
        <div
          className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${
            isVisible ? "animate-fade-in-up" : "opacity-0"
          }`}
          style={{ animationDelay: "1s" }}
        >
          <div>
            <h2 className="text-heading text-3xl font-bold mb-6">
              Our Manufacturing Process
            </h2>
            <div className="w-24 h-1 bg-ambica-secondary mb-6"></div>
            <p className="text-body text-lg mb-8 leading-relaxed">
              From initial consultation to final delivery, we follow a
              systematic approach that ensures quality, precision, and timely
              completion of every project.
            </p>

            <div className="space-y-6">
              {[
                {
                  step: "01",
                  title: "Consultation & Design",
                  desc: "Understanding your requirements and creating optimal solutions",
                },
                {
                  step: "02",
                  title: "Precision Manufacturing",
                  desc: "Using advanced CNC technology for accurate production",
                },
                {
                  step: "03",
                  title: "Quality Assurance",
                  desc: "Rigorous testing with precision instruments",
                },
                {
                  step: "04",
                  title: "Delivery & Support",
                  desc: "Timely delivery with ongoing technical support",
                },
              ].map((process, index) => (
                <div
                  key={index}
                  className="flex items-start animate-fade-in-left"
                  style={{ animationDelay: `${index * 0.1 + 1.2}s` }}
                >
                  <div className="bg-ambica-secondary text-white w-12 h-12 rounded-xl flex items-center justify-center font-bold mr-4 flex-shrink-0">
                    {process.step}
                  </div>
                  <div>
                    <h4 className="text-heading font-bold mb-1">
                      {process.title}
                    </h4>
                    <p className="text-body text-sm">{process.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            className="animate-fade-in-right"
            style={{ animationDelay: "1.2s" }}
          >
            <div className="relative">
              <img
                src={bearing1}
                alt="Manufacturing Process"
                className="w-full h-96 object-cover rounded-2xl shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-ambica-primary/20 to-ambica-secondary/20 rounded-2xl"></div>

              {/* Floating Process Indicators */}
              <div className="absolute top-6 right-6 bg-white rounded-xl p-3 shadow-lg animate-float">
                <div className="text-center">
                  <p className="text-xl font-bold text-ambica-primary">✓</p>
                  <p className="text-xs text-body">Quality Assured</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-20 gradient-bg-primary text-white rounded-2xl p-12 text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute animate-shimmer w-full h-full"></div>
          </div>

          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-lg mb-8 max-w-2xl mx-auto text-opacity-90">
              Contact our experts today for customized manufacturing solutions
              that meet your specific requirements.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="bg-ambica-secondary hover:bg-opacity-90 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-300 hover-lift"
              >
                Get Quote
              </Link>
              <Link
                to="/machinery"
                className="border-2 border-white text-white hover:bg-white hover:text-ambica-primary px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-300 hover-lift"
              >
                View Capabilities
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
