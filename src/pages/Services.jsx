import React from "react";
import { Link } from "react-router-dom";

const Services = () => {
  const services = [
    {
      title: "CNC Machining",
      description:
        "Precision CNC turning and milling services with 10+ advanced machines including TL-20, DX-100, DX-200, TL-165, TL-250, and DX-350 models.",
      link: "/services/cnc-machining",
      features: [
        "Precision Turning",
        "Complex Geometries",
        "High Volume Production",
        "Quality Assurance",
      ],
    },
    {
      title: "Bearing Rings",
      description:
        "High-quality bearing rings manufactured to precise specifications for various industrial applications and automotive sectors.",
      link: "/services/bearing-rings",
      features: [
        "Custom Specifications",
        "Industrial Grade",
        "Precision Manufacturing",
        "Quality Testing",
      ],
    },
    {
      title: "Brake Drums",
      description:
        "Precision-manufactured brake drums for automotive applications with strict quality control and dimensional accuracy.",
      link: "/services/brake-drums",
      features: [
        "Automotive Grade",
        "Dimensional Accuracy",
        "Heat Treatment",
        "Surface Finishing",
      ],
    },
    {
      title: "Textile Gears",
      description:
        "Specialized gears designed and manufactured for textile industry machinery with precision engineering.",
      link: "/services/textile-gears",
      features: [
        "Textile Industry",
        "Custom Design",
        "Precision Engineering",
        "Durability Focus",
      ],
    },
    {
      title: "Custom Job Work",
      description:
        "Comprehensive job work services including threading, grooving, boring, and other custom machining operations.",
      link: "/services/job-work",
      features: [
        "Threading Operations",
        "Grooving Services",
        "Boring Work",
        "Custom Solutions",
      ],
    },
    {
      title: "Fabrication",
      description:
        "New fabrication unit offering comprehensive fabrication services for diverse industrial manufacturing needs.",
      link: "/services/fabrication",
      features: [
        "Structural Fabrication",
        "Custom Assembly",
        "Welding Services",
        "Industrial Solutions",
      ],
    },
  ];

  return (
    <div className="bg-ambica-background min-h-screen py-16">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-heading text-4xl md:text-5xl font-bold mb-6">
            Our Services
          </h1>
          <p className="text-body text-lg max-w-3xl mx-auto">
            Comprehensive manufacturing and machining services backed by 35+
            years of experience and ISO 9001:2000 certification
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white border border-ambica-light rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
            >
              <div className="p-6">
                <h3 className="text-heading text-xl font-bold mb-3">
                  {service.title}
                </h3>
                <p className="text-body mb-4">{service.description}</p>

                <div className="mb-6">
                  <h4 className="text-heading font-semibold mb-2">
                    Key Features:
                  </h4>
                  <ul className="text-body text-sm space-y-1">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center">
                        <span className="w-2 h-2 bg-ambica-secondary rounded-full mr-2"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to={service.link}
                  className="inline-block bg-ambica-secondary hover:bg-opacity-90 text-white px-4 py-2 rounded font-semibold transition-all"
                >
                  Learn More
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Capabilities Section */}
        <div className="bg-white border border-ambica-light rounded-lg shadow-lg p-8">
          <div className="text-center mb-8">
            <h2 className="text-heading text-2xl font-bold mb-4">
              Why Choose Ambica Industries?
            </h2>
            <p className="text-body">
              Our commitment to quality and precision sets us apart
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="bg-ambica-primary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold">ISO</span>
              </div>
              <h3 className="text-heading font-semibold mb-2">ISO Certified</h3>
              <p className="text-body text-sm">
                9001:2000 Quality Management System
              </p>
            </div>

            <div className="text-center">
              <div className="bg-ambica-secondary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold">35+</span>
              </div>
              <h3 className="text-heading font-semibold mb-2">
                Years Experience
              </h3>
              <p className="text-body text-sm">Established since 1989</p>
            </div>

            <div className="text-center">
              <div className="bg-ambica-accent text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold">10+</span>
              </div>
              <h3 className="text-heading font-semibold mb-2">CNC Machines</h3>
              <p className="text-body text-sm">
                Advanced machinery and equipment
              </p>
            </div>

            <div className="text-center">
              <div className="bg-ambica-primary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold">24/7</span>
              </div>
              <h3 className="text-heading font-semibold mb-2">Quality Focus</h3>
              <p className="text-body text-sm">Continuous quality monitoring</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
