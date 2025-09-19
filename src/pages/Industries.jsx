import React from "react";

const Industries = () => {
  const industries = [
    {
      title: "Bearing Industry",
      description:
        "Specialized manufacturing of bearing rings and components for leading bearing manufacturers",
      services: [
        "Bearing Ring Manufacturing",
        "Precision Turning",
        "Quality Testing",
        "Custom Specifications",
      ],
      clients: ["FAG India - Vadodara", "Rolex Rings Pvt Ltd - Rajkot"],
      icon: "🔧",
    },
    {
      title: "Automotive Sector",
      description:
        "High-quality brake drums and automotive components with strict quality standards",
      services: [
        "Brake Drum Manufacturing",
        "Automotive Components",
        "Precision Machining",
        "Quality Assurance",
      ],
      clients: ["Leading Automotive Manufacturers", "Component Suppliers"],
      icon: "🚗",
    },
    {
      title: "Textile Industry",
      description:
        "Specialized gears and components for textile machinery and equipment",
      services: [
        "Textile Gear Manufacturing",
        "Machinery Components",
        "Custom Solutions",
        "Precision Engineering",
      ],
      clients: ["Textile Equipment Manufacturers", "Textile Mills"],
      icon: "🧵",
    },
    {
      title: "Industrial Manufacturing",
      description:
        "Custom job work and fabrication for diverse industrial applications",
      services: [
        "Threading Operations",
        "Grooving Services",
        "Boring Work",
        "Custom Fabrication",
      ],
      clients: [
        "Agrasen Engg. Ind. Ltd - Jaipur",
        "WatherFord (India) Pvt Ltd - Vadodara",
        "IMP Powers Ltd - Salvasa",
      ],
      icon: "🏭",
    },
  ];

  const clients = [
    "FAG India - Vadodara",
    "Rolex Rings Pvt Ltd – Rajkot",
    "Agrasen Engg. Ind. Ltd.– Jaipur",
    "WatherFord (India) Pvt Ltd – Vadodara",
    "IMP Powers Ltd. – Salvasa",
    "Electrothem – Ahmadabad",
    "JVS Engineers – Vadodara",
    "Mcnally Sayaji Engineering Limited - Vadodara",
  ];

  return (
    <div className="bg-ambica-background min-h-screen py-16">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-heading text-4xl md:text-5xl font-bold mb-6">
            Industries We Serve
          </h1>
          <p className="text-body text-lg max-w-3xl mx-auto">
            Providing specialized manufacturing solutions across diverse
            industrial sectors with 35+ years of expertise
          </p>
        </div>

        {/* Industries Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {industries.map((industry, index) => (
            <div
              key={index}
              className="bg-white border border-ambica-light rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow"
            >
              <div className="flex items-center mb-6">
                <span className="text-4xl mr-4">{industry.icon}</span>
                <h2 className="text-heading text-2xl font-bold">
                  {industry.title}
                </h2>
              </div>

              <p className="text-body mb-6">{industry.description}</p>

              <div className="mb-6">
                <h3 className="text-heading font-semibold mb-3">
                  Our Services:
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {industry.services.map((service, idx) => (
                    <div key={idx} className="flex items-center">
                      <span className="w-2 h-2 bg-ambica-secondary rounded-full mr-2"></span>
                      <span className="text-body text-sm">{service}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-heading font-semibold mb-3">
                  Key Clients:
                </h3>
                <div className="space-y-1">
                  {industry.clients.map((client, idx) => (
                    <p
                      key={idx}
                      className="text-ambica-primary text-sm font-medium"
                    >
                      {client}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Capabilities Section */}
        <div className="bg-white border border-ambica-light rounded-lg shadow-lg p-8 mb-16">
          <div className="text-center mb-8">
            <h2 className="text-heading text-2xl font-bold mb-4">
              Our Industrial Capabilities
            </h2>
            <p className="text-body">
              Advanced manufacturing capabilities across multiple sectors
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="bg-ambica-primary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-xl">🔩</span>
              </div>
              <h3 className="text-heading font-semibold mb-2">Threading</h3>
              <p className="text-body text-sm">
                Precision threading operations
              </p>
            </div>

            <div className="text-center">
              <div className="bg-ambica-secondary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-xl">⚙️</span>
              </div>
              <h3 className="text-heading font-semibold mb-2">Grooving</h3>
              <p className="text-body text-sm">Specialized grooving services</p>
            </div>

            <div className="text-center">
              <div className="bg-ambica-accent text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-xl">🔨</span>
              </div>
              <h3 className="text-heading font-semibold mb-2">Boring</h3>
              <p className="text-body text-sm">High-precision boring work</p>
            </div>

            <div className="text-center">
              <div className="bg-ambica-primary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-xl">🏗️</span>
              </div>
              <h3 className="text-heading font-semibold mb-2">Fabrication</h3>
              <p className="text-body text-sm">Custom fabrication solutions</p>
            </div>
          </div>
        </div>

        {/* Client List Section */}
        <div className="bg-ambica-primary text-white rounded-lg p-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold mb-4">
              Trusted by Leading Companies
            </h2>
            <p className="text-lg">
              Our valued clients across different industries
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {clients.map((client, index) => (
              <div
                key={index}
                className="bg-white bg-opacity-10 rounded-lg p-4 text-center"
              >
                <p className="font-medium">{client}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <button className="bg-ambica-secondary hover:bg-opacity-90 text-white px-8 py-3 rounded-lg font-semibold transition-all">
              Partner With Us
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Industries;
