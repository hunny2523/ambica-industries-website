import React from "react";

const About = () => {
  return (
    <div className="bg-ambica-background min-h-screen py-16">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-heading text-4xl md:text-5xl font-bold mb-6">
            About Ambica Industries
          </h1>
          <p className="text-body text-lg max-w-3xl mx-auto">
            A professionally managed multi-discipline industrial organization
            with expertise in precision manufacturing since 1989
          </p>
        </div>

        {/* Company Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="text-heading text-2xl font-bold mb-6">Our Story</h2>
            <div className="text-body space-y-4">
              <p>
                Ambica Industries is a professionally managed multi-discipline
                industrial organization with main interest in design,
                manufacturing, and job work for well-known companies in the
                Bearing industry.
              </p>
              <p>
                Our ISO 9001:2000 Certified company was established in the year
                1989. We broadly deal in the production of Bearing Rings, Brake
                Drums, Textile Gears, and other Job Work widely applicable in
                Industrial sectors like Threading, Grooving, Boring, and
                Automotive Sectors.
              </p>
              <p>
                Recently we have established our new unit of fabrication and we
                are also moving ahead in that industrial sector.
              </p>
            </div>
          </div>

          <div className="bg-white border border-ambica-light rounded-lg shadow-lg p-8">
            <h3 className="text-heading text-xl font-bold mb-6">
              Company Details
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="font-semibold text-body">Established:</span>
                <span className="text-ambica-primary font-bold">1989</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold text-body">Certification:</span>
                <span className="text-ambica-accent font-bold">
                  ISO 9001:2000
                </span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold text-body">Plot Area:</span>
                <span className="text-body">25,000 Sq. Ft.</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold text-body">Built-up Area:</span>
                <span className="text-body">8,000 Sq. Ft.</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold text-body">
                  Skilled Workers:
                </span>
                <span className="text-body">12 Professionals</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold text-body">Programmers:</span>
                <span className="text-body">5 (20+ years exp.)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Leadership Team */}
        <div className="mb-16">
          <h2 className="text-heading text-2xl font-bold mb-8 text-center">
            Leadership Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Mr. Arvind M. Patel",
                position: "Managing Director (Operations)",
                phone: "+91-9879764304",
              },
              {
                name: "Mr. Hitesh A. Patel",
                position: "Technical Director (Production)",
                phone: "+91-9879764307",
              },
              {
                name: "Mr. Raship A. Patel",
                position: "Technical Director (Production)",
                phone: "+91-9724475099",
              },
            ].map((leader, index) => (
              <div
                key={index}
                className="bg-white border border-ambica-light rounded-lg shadow-lg p-6 text-center"
              >
                <h3 className="text-heading text-lg font-bold mb-2">
                  {leader.name}
                </h3>
                <p className="text-ambica-primary font-semibold mb-2">
                  {leader.position}
                </p>
                <p className="text-body">{leader.phone}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-ambica-primary text-white rounded-lg p-8">
            <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
            <p>
              To deliver enhanced solutions and performance that positively
              impact our customers' bottom line through skill, persistence, and
              world-class manufacturing capabilities.
            </p>
          </div>

          <div className="bg-white border border-ambica-light rounded-lg shadow-lg p-8">
            <h3 className="text-heading text-2xl font-bold mb-4">Our Vision</h3>
            <p className="text-body">
              To continue with an unyielding focus on the future and commitment
              to increase global opportunities while fostering the highest
              quality standards and award-winning service.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
