import React from "react";

const CNCMachining = () => {
  const machines = [
    {
      name: "TL-20 (Lokesh)",
      count: 2,
      capacity: "OD 240 mm dia. between centre 275mm",
    },
    {
      name: "DX-100 (Jyoti)",
      count: 1,
      capacity: "OD 100 mm dia. turning length 100 mm",
    },
    {
      name: "DX-200 (Jyoti)",
      count: 1,
      capacity: "OD 300 mm dia. between centre 500 mm",
    },
    {
      name: "TL-165 (Lokesh)",
      count: 3,
      capacity: "OD 200 mm dia. between centre 200 mm",
    },
    {
      name: "TL-250 (Lokesh)",
      count: 2,
      capacity: "OD 250 mm dia. between centre 400 mm",
    },
    {
      name: "DX-350 (Jyoti)",
      count: 1,
      capacity: "OD 550 mm dia. between centre 1500 mm",
    },
  ];

  return (
    <div className="bg-ambica-background min-h-screen py-16">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-heading text-4xl md:text-5xl font-bold mb-6">
            CNC Machining Services
          </h1>
          <p className="text-body text-lg max-w-3xl mx-auto">
            Precision CNC turning and milling with 10+ advanced machines for
            complex manufacturing requirements
          </p>
        </div>

        {/* Service Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="text-heading text-3xl font-bold mb-6">
              Advanced CNC Capabilities
            </h2>
            <p className="text-body mb-6">
              Our CNC machining department features 10 state-of-the-art machines
              from renowned manufacturers like Lokesh and Jyoti, enabling us to
              handle diverse precision manufacturing requirements across
              multiple industries.
            </p>

            <div className="space-y-4">
              <div className="flex items-center">
                <span className="w-3 h-3 bg-ambica-secondary rounded-full mr-3"></span>
                <span className="text-body">
                  High-precision turning operations
                </span>
              </div>
              <div className="flex items-center">
                <span className="w-3 h-3 bg-ambica-secondary rounded-full mr-3"></span>
                <span className="text-body">
                  Complex geometry manufacturing
                </span>
              </div>
              <div className="flex items-center">
                <span className="w-3 h-3 bg-ambica-secondary rounded-full mr-3"></span>
                <span className="text-body">
                  Small to medium batch production
                </span>
              </div>
              <div className="flex items-center">
                <span className="w-3 h-3 bg-ambica-secondary rounded-full mr-3"></span>
                <span className="text-body">Tight tolerance maintenance</span>
              </div>
            </div>
          </div>

          <div className="bg-white border border-ambica-light rounded-lg shadow-lg p-8">
            <h3 className="text-heading text-2xl font-bold mb-6">
              Service Specifications
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="font-semibold text-body">
                  Total CNC Machines:
                </span>
                <span className="text-ambica-primary font-bold">10 Units</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold text-body">
                  Max OD Capacity:
                </span>
                <span className="text-body">550 mm</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold text-body">Max Length:</span>
                <span className="text-body">1500 mm</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold text-body">Tolerance:</span>
                <span className="text-ambica-accent font-bold">±0.01 mm</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold text-body">
                  Production Capacity:
                </span>
                <span className="text-body">24/7 Operation</span>
              </div>
            </div>
          </div>
        </div>

        {/* Machine Fleet */}
        <div className="mb-16">
          <div className="text-center mb-8">
            <h2 className="text-heading text-3xl font-bold mb-4">
              Our CNC Machine Fleet
            </h2>
            <p className="text-body">
              Advanced machinery for precision manufacturing
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {machines.map((machine, index) => (
              <div
                key={index}
                className="bg-white border border-ambica-light rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-heading text-lg font-bold">
                    {machine.name}
                  </h3>
                  <span className="bg-ambica-secondary text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {machine.count} {machine.count > 1 ? "Units" : "Unit"}
                  </span>
                </div>
                <p className="text-body">
                  <span className="font-semibold">Capacity:</span>{" "}
                  {machine.capacity}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Applications */}
        <div className="mb-16">
          <div className="text-center mb-8">
            <h2 className="text-heading text-3xl font-bold mb-4">
              Applications & Industries
            </h2>
            <p className="text-body">
              CNC machining solutions across diverse sectors
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white border border-ambica-light rounded-lg shadow-lg p-6 text-center">
              <div className="bg-ambica-primary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🔧</span>
              </div>
              <h3 className="text-heading font-semibold mb-2">
                Bearing Components
              </h3>
              <p className="text-body text-sm">
                Precision bearing rings and components
              </p>
            </div>

            <div className="bg-white border border-ambica-light rounded-lg shadow-lg p-6 text-center">
              <div className="bg-ambica-secondary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🚗</span>
              </div>
              <h3 className="text-heading font-semibold mb-2">
                Automotive Parts
              </h3>
              <p className="text-body text-sm">
                Brake drums and automotive components
              </p>
            </div>

            <div className="bg-ambica-accent text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🧵</span>
            </div>
            <h3 className="text-heading font-semibold mb-2">Textile Gears</h3>
            <p className="text-body text-sm">
              Precision gears for textile machinery
            </p>
          </div>

          <div className="bg-white border border-ambica-light rounded-lg shadow-lg p-6 text-center">
            <div className="bg-ambica-primary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🏭</span>
            </div>
            <h3 className="text-heading font-semibold mb-2">
              Industrial Components
            </h3>
            <p className="text-body text-sm">
              Custom industrial parts and assemblies
            </p>
          </div>
        </div>

        {/* Quality & Process */}
        <div className="bg-white border border-ambica-light rounded-lg shadow-lg p-8 mb-16">
          <div className="text-center mb-8">
            <h2 className="text-heading text-2xl font-bold mb-4">
              Quality & Process Control
            </h2>
            <p className="text-body">
              Rigorous quality standards throughout the manufacturing process
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-ambica-primary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">1</span>
              </div>
              <h3 className="text-heading font-semibold mb-2">
                Programming & Setup
              </h3>
              <p className="text-body text-sm">
                Expert programming by certified professionals with 20+ years
                experience
              </p>
            </div>

            <div className="text-center">
              <div className="bg-ambica-secondary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">2</span>
              </div>
              <h3 className="text-heading font-semibold mb-2">
                Precision Machining
              </h3>
              <p className="text-body text-sm">
                Advanced CNC operations with continuous monitoring
              </p>
            </div>

            <div className="text-center">
              <div className="bg-ambica-accent text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">3</span>
              </div>
              <h3 className="text-heading font-semibold mb-2">
                Quality Inspection
              </h3>
              <p className="text-body text-sm">
                Comprehensive testing with precision instruments
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-ambica-primary text-white rounded-lg p-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready for Your CNC Machining Project?
          </h2>
          <p className="text-lg mb-6 max-w-2xl mx-auto">
            Get precision manufacturing solutions with our advanced CNC
            capabilities and experienced team
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-ambica-secondary hover:bg-opacity-90 text-white px-8 py-3 rounded-lg font-semibold transition-all">
              Request Quote
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-ambica-primary px-8 py-3 rounded-lg font-semibold transition-all">
              Technical Consultation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CNCMachining;
