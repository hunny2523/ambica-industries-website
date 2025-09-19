import React from "react";

const Machinery = () => {
  const cncMachines = [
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

  const vmcMachines = [
    {
      name: "Vertical Milling Centre VF-3",
      make: "Haas",
      strokes: "1016 mm x 508 mm x 635 mm",
      attachment: "4th Axis",
      tableSize: "1219 mm x 457 mm",
    },
    {
      name: "Vertical Milling Centre DX1050",
      make: "JYOTI CNC AUTOMATION PVT. LTD.",
      strokes: "1050 mm x 508 mm x 635 mm",
      attachment: "4th Axis",
      tableSize: "1250 mm x 457 mm",
    },
  ];

  return (
    <div className="bg-ambica-background min-h-screen py-16">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-heading text-4xl md:text-5xl font-bold mb-6">
            Machinery & Equipment
          </h1>
          <p className="text-body text-lg max-w-3xl mx-auto">
            State-of-the-art manufacturing equipment and precision instruments
            for superior quality production
          </p>
        </div>

        {/* CNC Machines Section */}
        <div className="mb-16">
          <div className="text-center mb-8">
            <h2 className="text-heading text-3xl font-bold mb-4">
              CNC Machines
            </h2>
            <p className="text-body">
              10 Advanced CNC Machines for Precision Manufacturing
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cncMachines.map((machine, index) => (
              <div
                key={index}
                className="bg-white border border-ambica-light rounded-lg shadow-lg p-6"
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

        {/* VMC Machines Section */}
        <div className="mb-16">
          <div className="text-center mb-8">
            <h2 className="text-heading text-3xl font-bold mb-4">
              VMC Machines
            </h2>
            <p className="text-body">
              2 Vertical Milling Centres with Advanced Capabilities
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {vmcMachines.map((machine, index) => (
              <div
                key={index}
                className="bg-white border border-ambica-light rounded-lg shadow-lg p-6"
              >
                <h3 className="text-heading text-xl font-bold mb-4">
                  {machine.name}
                </h3>
                <div className="space-y-3 text-body">
                  <div className="flex justify-between">
                    <span className="font-semibold">Make:</span>
                    <span className="text-ambica-primary font-semibold">
                      {machine.make}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold">Strokes (XYZ):</span>
                    <span>{machine.strokes}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold">Special Attachment:</span>
                    <span className="text-ambica-accent font-semibold">
                      {machine.attachment}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold">Table Size:</span>
                    <span>{machine.tableSize}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Other Equipment Section */}
        <div className="mb-16">
          <div className="text-center mb-8">
            <h2 className="text-heading text-3xl font-bold mb-4">
              Additional Equipment
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white border border-ambica-light rounded-lg shadow-lg p-6 text-center">
              <div className="bg-ambica-primary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold">8</span>
              </div>
              <h3 className="text-heading text-xl font-bold mb-2">
                Conventional Lathes
              </h3>
              <p className="text-body">
                Traditional precision turning machines
              </p>
            </div>

            <div className="bg-white border border-ambica-light rounded-lg shadow-lg p-6 text-center">
              <div className="bg-ambica-secondary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold">2</span>
              </div>
              <h3 className="text-heading text-xl font-bold mb-2">
                Multi Cutting Bandsaw
              </h3>
              <p className="text-body">OD 300mm cutting capacity</p>
            </div>

            <div className="bg-white border border-ambica-light rounded-lg shadow-lg p-6 text-center">
              <div className="bg-ambica-accent text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold">18</span>
              </div>
              <h3 className="text-heading text-xl font-bold mb-2">
                Precision Instruments
              </h3>
              <p className="text-body">High-precision measuring tools</p>
            </div>
          </div>
        </div>

        {/* Capabilities Highlight */}
        <div className="bg-ambica-primary text-white rounded-lg p-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4">
              Manufacturing Capabilities
            </h2>
            <p className="text-lg mb-6">
              Our advanced machinery enables us to handle complex manufacturing
              requirements with precision and efficiency
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <h3 className="text-3xl font-bold mb-2">25K</h3>
                <p>Sq. Ft. Facility</p>
              </div>
              <div className="text-center">
                <h3 className="text-3xl font-bold mb-2">10+</h3>
                <p>CNC Machines</p>
              </div>
              <div className="text-center">
                <h3 className="text-3xl font-bold mb-2">2</h3>
                <p>VMC Units</p>
              </div>
              <div className="text-center">
                <h3 className="text-3xl font-bold mb-2">24/7</h3>
                <p>Production</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Machinery;
