import React, { useEffect, useState } from "react";

// Import images
import bearing1 from "../assets/bearing1.jpg";
import images from "../assets/images.jpg";
import img1 from "../assets/img1.webp";
import img2 from "../assets/img2.webp";
import img3 from "../assets/img3.webp";
import img4 from "../assets/img4.webp";

const Machinery = () => {
  const [isVisible, setIsVisible] = useState({});
  const [selectedCategory, setSelectedCategory] = useState("cnc");

  useEffect(() => {
    setTimeout(() => setIsVisible({ header: true }), 100);
    setTimeout(
      () => setIsVisible((prev) => ({ ...prev, machines: true })),
      300
    );
    setTimeout(
      () => setIsVisible((prev) => ({ ...prev, features: true })),
      500
    );
    setTimeout(
      () => setIsVisible((prev) => ({ ...prev, capabilities: true })),
      700
    );
  }, []);

  const cncMachines = [
    {
      name: "TL-20 (Lokesh)",
      count: 2,
      capacity: "OD 240 mm dia. between centre 275mm",
      type: "CNC Lathe",
      specialization: "Precision Turning",
      image: img1,
    },
    {
      name: "DX-100 (Jyoti)",
      count: 1,
      capacity: "OD 100 mm dia. turning length 100 mm",
      type: "CNC Lathe",
      specialization: "Small Parts",
      image: img2,
    },
    {
      name: "DX-200 (Jyoti)",
      count: 1,
      capacity: "OD 300 mm dia. between centre 500 mm",
      type: "CNC Lathe",
      specialization: "Medium Components",
      image: img3,
    },
    {
      name: "TL-165 (Lokesh)",
      count: 3,
      capacity: "OD 200 mm dia. between centre 200 mm",
      type: "CNC Lathe",
      specialization: "Standard Production",
      image: img4,
    },
    {
      name: "TL-250 (Lokesh)",
      count: 2,
      capacity: "OD 250 mm dia. between centre 400 mm",
      type: "CNC Lathe",
      specialization: "Large Diameter",
      image: bearing1,
    },
    {
      name: "DX-350 (Jyoti)",
      count: 1,
      capacity: "OD 550 mm dia. between centre 1500 mm",
      type: "CNC Lathe",
      specialization: "Heavy Duty",
      image: images,
    },
  ];

  const vmcMachines = [
    {
      name: "Vertical Milling Centre VF-3",
      make: "Haas",
      strokes: "1016 mm x 508 mm x 635 mm",
      attachment: "4th Axis",
      tableSize: "1219 mm x 457 mm",
      capabilities: [
        "Complex Geometries",
        "Multi-Axis Machining",
        "High Precision",
      ],
      image: img1,
    },
    {
      name: "Vertical Milling Centre DX1050",
      make: "JYOTI CNC AUTOMATION PVT. LTD.",
      strokes: "1050 mm x 508 mm x 635 mm",
      attachment: "4th Axis",
      tableSize: "1250 mm x 457 mm",
      capabilities: [
        "Large Components",
        "Rotary Operations",
        "Production Efficiency",
      ],
      image: img2,
    },
  ];

  const machineCategories = {
    cnc: {
      title: "CNC Machines",
      count: "10",
      description: "Advanced CNC Machines for Precision Manufacturing",
    },
    vmc: {
      title: "VMC Machines",
      count: "2",
      description: "Vertical Milling Centres with Advanced Capabilities",
    },
    conventional: {
      title: "Conventional",
      count: "8",
      description: "Traditional Precision Manufacturing Equipment",
    },
  };

  const renderMachineCard = (machine, index, type) => (
    <div
      key={index}
      className="bg-white border border-ambica-light rounded-2xl shadow-lg overflow-hidden hover-lift group"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={machine.image}
          alt={machine.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>

        {machine.count && (
          <div className="absolute top-4 right-4 bg-ambica-secondary text-white px-3 py-1 rounded-full text-sm font-semibold animate-pulse">
            {machine.count} {machine.count > 1 ? "Units" : "Unit"}
          </div>
        )}

        {machine.type && (
          <div className="absolute bottom-4 left-4 bg-white/90 text-ambica-primary px-3 py-1 rounded-full text-sm font-semibold">
            {machine.type}
          </div>
        )}
      </div>

      <div className="p-6">
        <h3 className="text-heading text-lg font-bold mb-3 group-hover:text-ambica-primary transition-colors">
          {machine.name}
        </h3>

        {machine.specialization && (
          <div className="mb-3">
            <span className="inline-block bg-ambica-background text-ambica-primary px-3 py-1 rounded-full text-sm font-medium">
              {machine.specialization}
            </span>
          </div>
        )}

        <div className="space-y-2 text-sm text-body">
          {machine.capacity && (
            <p>
              <span className="font-semibold">Capacity:</span>{" "}
              {machine.capacity}
            </p>
          )}
          {machine.make && (
            <p>
              <span className="font-semibold">Make:</span>{" "}
              <span className="text-ambica-primary font-semibold">
                {machine.make}
              </span>
            </p>
          )}
          {machine.strokes && (
            <p>
              <span className="font-semibold">Strokes (XYZ):</span>{" "}
              {machine.strokes}
            </p>
          )}
          {machine.attachment && (
            <p>
              <span className="font-semibold">Special Attachment:</span>{" "}
              <span className="text-ambica-accent font-semibold">
                {machine.attachment}
              </span>
            </p>
          )}
          {machine.tableSize && (
            <p>
              <span className="font-semibold">Table Size:</span>{" "}
              {machine.tableSize}
            </p>
          )}
        </div>

        {machine.capabilities && (
          <div className="mt-4">
            <p className="font-semibold text-sm mb-2">Key Capabilities:</p>
            <div className="flex flex-wrap gap-1">
              {machine.capabilities.map((capability, idx) => (
                <span
                  key={idx}
                  className="text-xs bg-ambica-accent/10 text-ambica-accent px-2 py-1 rounded"
                >
                  {capability}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="bg-ambica-background min-h-screen py-16">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div
          className={`text-center mb-20 ${
            isVisible.header ? "animate-fade-in-up" : "opacity-0"
          }`}
        >
          <h1 className="text-heading text-5xl md:text-6xl font-bold mb-6">
            Machinery & Equipment
          </h1>
          <div className="w-32 h-1 bg-ambica-secondary mx-auto mb-6"></div>
          <p className="text-body text-xl max-w-4xl mx-auto leading-relaxed">
            State-of-the-art manufacturing equipment and precision instruments
            for superior quality production
          </p>
        </div>

        {/* Machine Categories Filter */}
        <div
          className={`flex justify-center mb-12 ${
            isVisible.machines ? "animate-fade-in-up" : "opacity-0"
          }`}
        >
          <div className="bg-white border border-ambica-light rounded-2xl p-2 shadow-lg">
            {Object.entries(machineCategories).map(([key, category]) => (
              <button
                key={key}
                onClick={() => setSelectedCategory(key)}
                className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 mx-1 ${
                  selectedCategory === key
                    ? "bg-ambica-primary text-white shadow-lg"
                    : "text-body hover:bg-ambica-background hover:text-ambica-primary"
                }`}
              >
                {category.title} ({category.count})
              </button>
            ))}
          </div>
        </div>

        {/* Machine Showcase */}
        <div
          className={`mb-20 ${
            isVisible.machines ? "animate-fade-in-up" : "opacity-0"
          }`}
        >
          <div className="text-center mb-12">
            <h2 className="text-heading text-3xl font-bold mb-4">
              {machineCategories[selectedCategory].title}
            </h2>
            <p className="text-body text-lg">
              {machineCategories[selectedCategory].description}
            </p>
          </div>

          {selectedCategory === "cnc" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-fade-in-up">
              {cncMachines.map((machine, index) =>
                renderMachineCard(machine, index, "cnc")
              )}
            </div>
          )}

          {selectedCategory === "vmc" && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-fade-in-up">
              {vmcMachines.map((machine, index) =>
                renderMachineCard(machine, index, "vmc")
              )}
            </div>
          )}

          {selectedCategory === "conventional" && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 animate-fade-in-up">
              {[
                {
                  name: "Conventional Lathes",
                  count: 8,
                  capacity: "Traditional precision turning machines",
                  specialization: "Manual Operations",
                  image: img3,
                  type: "Lathe",
                },
                {
                  name: "Multi Cutting Bandsaw",
                  count: 2,
                  capacity: "OD 300mm cutting capacity",
                  specialization: "Material Cutting",
                  image: img4,
                  type: "Bandsaw",
                },
                {
                  name: "Precision Instruments",
                  count: 18,
                  capacity: "High-precision measuring tools",
                  specialization: "Quality Control",
                  image: bearing1,
                  type: "Measurement",
                },
              ].map((machine, index) =>
                renderMachineCard(machine, index, "conventional")
              )}
            </div>
          )}
        </div>

        {/* Technical Features */}
        <div
          className={`mb-20 ${
            isVisible.features ? "animate-fade-in-up" : "opacity-0"
          }`}
        >
          <div className="text-center mb-12">
            <h2 className="text-heading text-3xl font-bold mb-4">
              Technical Excellence
            </h2>
            <div className="w-24 h-1 bg-ambica-secondary mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: "⚙️",
                title: "4th Axis Capability",
                description: "Advanced rotary machining for complex geometries",
                color: "bg-ambica-primary",
              },
              {
                icon: "🎯",
                title: "High Precision",
                description: "Tolerance levels up to ±0.001mm accuracy",
                color: "bg-ambica-secondary",
              },
              {
                icon: "🔄",
                title: "24/7 Operations",
                description: "Continuous production capability",
                color: "bg-ambica-accent",
              },
              {
                icon: "📊",
                title: "Quality Control",
                description: "18 precision measuring instruments",
                color: "bg-ambica-primary",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="bg-white border border-ambica-light rounded-2xl shadow-lg p-6 text-center hover-lift group"
              >
                <div
                  className={`${feature.color} text-white w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}
                >
                  <span className="text-2xl">{feature.icon}</span>
                </div>
                <h3 className="text-heading font-bold mb-2">{feature.title}</h3>
                <p className="text-body text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Manufacturing Capabilities */}
        <div
          className={`gradient-bg-primary text-white rounded-2xl p-12 mb-20 relative overflow-hidden ${
            isVisible.capabilities ? "animate-fade-in-up" : "opacity-0"
          }`}
        >
          <div className="absolute inset-0 opacity-10">
            <div className="absolute animate-shimmer w-full h-full"></div>
          </div>

          <div className="relative z-10">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Manufacturing Capabilities
              </h2>
              <p className="text-lg text-opacity-90">
                Our advanced machinery enables us to handle complex
                manufacturing requirements with precision and efficiency
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { value: "25K", label: "Sq. Ft. Facility", icon: "🏭" },
                { value: "10+", label: "CNC Machines", icon: "⚙️" },
                { value: "2", label: "VMC Units", icon: "🔧" },
                { value: "24/7", label: "Production", icon: "🕐" },
              ].map((stat, index) => (
                <div key={index} className="text-center group">
                  <div className="text-4xl mb-2 group-hover:animate-bounce">
                    {stat.icon}
                  </div>
                  <h3 className="text-4xl md:text-5xl font-bold mb-2 group-hover:text-ambica-secondary transition-colors">
                    {stat.value}
                  </h3>
                  <p className="text-opacity-90">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-white border border-ambica-light rounded-2xl shadow-xl p-12 text-center">
          <h2 className="text-heading text-3xl md:text-4xl font-bold mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-body text-lg mb-8 max-w-2xl mx-auto">
            Our state-of-the-art machinery and experienced team are ready to
            bring your precision manufacturing requirements to life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-ambica-primary hover:bg-opacity-90 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-300 hover-lift">
              Request Quote
            </button>
            <button className="border-2 border-ambica-primary text-ambica-primary hover:bg-ambica-primary hover:text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-300 hover-lift">
              Schedule Visit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Machinery;
