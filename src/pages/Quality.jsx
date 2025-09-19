import React from "react";

const Quality = () => {
  const instruments = [
    {
      name: "Vernier caliper",
      description: "0-200 mm (digital)",
      leastCount: "0.010",
      maker: "Mitutoyo",
    },
    {
      name: "Vernier caliper",
      description: "0-300 mm (digital)",
      leastCount: "0.010",
      maker: "Mitutoyo",
    },
    {
      name: "Vernier caliper",
      description: "0-200 mm (Dial)",
      leastCount: "0.020",
      maker: "Mitutoyo",
    },
    {
      name: "Vernier caliper",
      description: "0-300 mm (simple)",
      leastCount: "0.020",
      maker: "Mitutoyo",
    },
    {
      name: "Micro meter",
      description: "0-25 mm",
      leastCount: "0.010",
      maker: "Mitutoyo",
    },
    {
      name: "Micro meter",
      description: "25-50 mm",
      leastCount: "0.010",
      maker: "Mitutoyo",
    },
    {
      name: "Micro meter",
      description: "50-75 mm",
      leastCount: "0.010",
      maker: "Mitutoyo",
    },
    {
      name: "Bore gauge",
      description: "18-30 mm",
      leastCount: "0.010",
      maker: "Mitutoyo",
    },
    {
      name: "Bore gauge",
      description: "50-150 mm",
      leastCount: "0.010",
      maker: "Mitutoyo",
    },
    {
      name: "Profile Projector",
      description: "10x 20x 50x",
      leastCount: "-",
      maker: "Praka",
    },
    {
      name: "Height gauge",
      description: "0-300 mm (digital)",
      leastCount: "0.010",
      maker: "Baker",
    },
    {
      name: "Comparator Gauge",
      description: "0-350 mm (100 pcs)",
      leastCount: "-",
      maker: "Local",
    },
    {
      name: "Angle protector",
      description: "-",
      leastCount: "-",
      maker: "Mitutoyo",
    },
    {
      name: "Slip gauge",
      description: "82 pcs",
      leastCount: "-",
      maker: "Russian",
    },
    {
      name: "Roughness tester",
      description: "0.100 µ",
      leastCount: "-",
      maker: "Mitutoyo",
    },
    {
      name: "Dial Indicator",
      description: "Half round (45 Nos)",
      leastCount: "0.01",
      maker: "Baker",
    },
    {
      name: "Dial Indicator",
      description: "Full round (17 Nos)",
      leastCount: "0.01",
      maker: "Mitutoyo",
    },
    {
      name: "Dial Indicator",
      description: "Full round (10 Nos)",
      leastCount: "0.001",
      maker: "Mitutoyo",
    },
  ];

  return (
    <div className="bg-ambica-background min-h-screen py-16">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-heading text-4xl md:text-5xl font-bold mb-6">
            Quality Assurance
          </h1>
          <p className="text-body text-lg max-w-3xl mx-auto">
            ISO 9001:2000 certified quality management system ensuring precision
            and excellence in every product
          </p>
        </div>

        {/* ISO Certification Section */}
        <div className="bg-white border border-ambica-light rounded-lg shadow-lg p-8 mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-heading text-3xl font-bold mb-6">
                ISO 9001:2000 Certified
              </h2>
              <p className="text-body mb-6">
                Ambica Industries is proud to be ISO 9001:2000 certified,
                demonstrating our commitment to maintaining the highest quality
                standards in manufacturing and customer service.
              </p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <span className="w-3 h-3 bg-ambica-accent rounded-full mr-3"></span>
                  <span className="text-body">
                    Continuous Quality Improvement
                  </span>
                </div>
                <div className="flex items-center">
                  <span className="w-3 h-3 bg-ambica-accent rounded-full mr-3"></span>
                  <span className="text-body">Customer Satisfaction Focus</span>
                </div>
                <div className="flex items-center">
                  <span className="w-3 h-3 bg-ambica-accent rounded-full mr-3"></span>
                  <span className="text-body">
                    Process Documentation & Control
                  </span>
                </div>
                <div className="flex items-center">
                  <span className="w-3 h-3 bg-ambica-accent rounded-full mr-3"></span>
                  <span className="text-body">
                    Employee Training & Development
                  </span>
                </div>
              </div>
            </div>

            <div className="text-center">
              <div className="bg-ambica-primary text-white w-32 h-32 rounded-full flex items-center justify-center mx-auto mb-6">
                <div className="text-center">
                  <div className="text-3xl font-bold">ISO</div>
                  <div className="text-sm">9001:2000</div>
                </div>
              </div>
              <h3 className="text-heading text-xl font-bold mb-2">
                Quality Management System
              </h3>
              <p className="text-body">Certified since establishment</p>
            </div>
          </div>
        </div>

        {/* Quality Process Section */}
        <div className="mb-16">
          <div className="text-center mb-8">
            <h2 className="text-heading text-3xl font-bold mb-4">
              Our Quality Process
            </h2>
            <p className="text-body">
              Comprehensive quality control at every stage of production
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white border border-ambica-light rounded-lg shadow-lg p-6 text-center">
              <div className="bg-ambica-primary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">1</span>
              </div>
              <h3 className="text-heading font-semibold mb-2">
                Material Inspection
              </h3>
              <p className="text-body text-sm">
                Raw material quality verification
              </p>
            </div>

            <div className="bg-white border border-ambica-light rounded-lg shadow-lg p-6 text-center">
              <div className="bg-ambica-secondary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">2</span>
              </div>
              <h3 className="text-heading font-semibold mb-2">
                In-Process Control
              </h3>
              <p className="text-body text-sm">
                Continuous monitoring during production
              </p>
            </div>

            <div className="bg-ambica-accent text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">3</span>
            </div>
            <h3 className="text-heading font-semibold mb-2">
              Precision Testing
            </h3>
            <p className="text-body text-sm">
              Advanced instrument verification
            </p>
          </div>

          <div className="bg-white border border-ambica-light rounded-lg shadow-lg p-6 text-center">
            <div className="bg-ambica-primary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">4</span>
            </div>
            <h3 className="text-heading font-semibold mb-2">
              Final Inspection
            </h3>
            <p className="text-body text-sm">
              Complete quality verification before delivery
            </p>
          </div>
        </div>

        {/* Precision Instruments Section */}
        <div className="mb-16">
          <div className="text-center mb-8">
            <h2 className="text-heading text-3xl font-bold mb-4">
              Precision Instruments
            </h2>
            <p className="text-body">
              18 High-precision measuring instruments for quality assurance
            </p>
          </div>

          <div className="bg-white border border-ambica-light rounded-lg shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-ambica-primary text-white">
                    <th className="px-6 py-3 text-left">Instrument Name</th>
                    <th className="px-6 py-3 text-left">Description</th>
                    <th className="px-6 py-3 text-left">Least Count</th>
                    <th className="px-6 py-3 text-left">Maker</th>
                  </tr>
                </thead>
                <tbody>
                  {instruments.map((instrument, index) => (
                    <tr
                      key={index}
                      className={
                        index % 2 === 0 ? "bg-ambica-background" : "bg-white"
                      }
                    >
                      <td className="px-6 py-4 text-heading font-semibold">
                        {instrument.name}
                      </td>
                      <td className="px-6 py-4 text-body">
                        {instrument.description}
                      </td>
                      <td className="px-6 py-4 text-body">
                        {instrument.leastCount}
                      </td>
                      <td className="px-6 py-4 text-ambica-primary font-semibold">
                        {instrument.maker}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Quality Commitment Section */}
        <div className="bg-ambica-primary text-white rounded-lg p-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-6">Our Quality Commitment</h2>
            <p className="text-lg mb-8 max-w-3xl mx-auto">
              We preserve and foster the highest quality standards,
              award-winning service, and effective world-class solutions for our
              customers
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <h3 className="text-2xl font-bold mb-2">100%</h3>
                <p>Quality Inspection</p>
              </div>
              <div className="text-center">
                <h3 className="text-2xl font-bold mb-2">35+</h3>
                <p>Years Experience</p>
              </div>
              <div className="text-center">
                <h3 className="text-2xl font-bold mb-2">18</h3>
                <p>Precision Instruments</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Quality;
