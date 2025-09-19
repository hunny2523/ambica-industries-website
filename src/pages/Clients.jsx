import React from "react";

const Clients = () => {
  const clients = [
    {
      name: "FAG India",
      location: "Vadodara",
      industry: "Bearing Manufacturing",
      description: "Leading bearing manufacturer and trusted partner",
      services: "Bearing Rings, Precision Components",
    },
    {
      name: "Rolex Rings Pvt Ltd",
      location: "Rajkot",
      industry: "Automotive Components",
      description: "Premium automotive component manufacturer",
      services: "Precision Machining, Custom Components",
    },
    {
      name: "Agrasen Engg. Ind. Ltd.",
      location: "Jaipur",
      industry: "Industrial Engineering",
      description: "Engineering solutions and industrial equipment",
      services: "Custom Job Work, Fabrication",
    },
    {
      name: "WatherFord (India) Pvt Ltd",
      location: "Vadodara",
      industry: "Oil & Gas Equipment",
      description: "International oil and gas equipment manufacturer",
      services: "Precision Machining, Specialized Components",
    },
    {
      name: "IMP Powers Ltd",
      location: "Salvasa",
      industry: "Power Generation",
      description: "Power generation equipment and solutions",
      services: "Industrial Components, Custom Manufacturing",
    },
    {
      name: "Electrothem",
      location: "Ahmadabad",
      industry: "Electrical Equipment",
      description: "Electrical and thermal equipment manufacturer",
      services: "Precision Parts, Job Work",
    },
    {
      name: "JVS Engineers",
      location: "Vadodara",
      industry: "Engineering Services",
      description: "Comprehensive engineering solutions provider",
      services: "Custom Machining, Engineering Support",
    },
    {
      name: "Mcnally Sayaji Engineering Limited",
      location: "Vadodara",
      industry: "Heavy Engineering",
      description: "Heavy engineering and industrial equipment",
      services: "Heavy Components, Precision Manufacturing",
    },
  ];

  const testimonials = [
    {
      quote:
        "Ambica Industries has been our trusted partner for precision bearing rings. Their quality and timely delivery are exceptional.",
      author: "FAG India",
      industry: "Bearing Manufacturing",
    },
    {
      quote:
        "The precision and quality of components from Ambica Industries meet our stringent automotive standards consistently.",
      author: "Rolex Rings Pvt Ltd",
      industry: "Automotive",
    },
    {
      quote:
        "Their CNC machining capabilities and attention to detail make them an ideal partner for our specialized requirements.",
      author: "WatherFord (India) Pvt Ltd",
      industry: "Oil & Gas",
    },
  ];

  return (
    <div className="bg-ambica-background min-h-screen py-16">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-heading text-4xl md:text-5xl font-bold mb-6">
            Our Valued Clients
          </h1>
          <p className="text-body text-lg max-w-3xl mx-auto">
            Trusted by leading companies across diverse industries for precision
            manufacturing and quality excellence
          </p>
        </div>

        {/* Client Overview Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          <div className="bg-white border border-ambica-light rounded-lg shadow-lg p-6 text-center">
            <h3 className="text-3xl font-bold text-ambica-primary mb-2">8+</h3>
            <p className="text-body">Trusted Clients</p>
          </div>
          <div className="bg-white border border-ambica-light rounded-lg shadow-lg p-6 text-center">
            <h3 className="text-3xl font-bold text-ambica-primary mb-2">35+</h3>
            <p className="text-body">Years Partnership</p>
          </div>
          <div className="bg-white border border-ambica-light rounded-lg shadow-lg p-6 text-center">
            <h3 className="text-3xl font-bold text-ambica-primary mb-2">4</h3>
            <p className="text-body">Industry Sectors</p>
          </div>
          <div className="bg-white border border-ambica-light rounded-lg shadow-lg p-6 text-center">
            <h3 className="text-3xl font-bold text-ambica-primary mb-2">
              100%
            </h3>
            <p className="text-body">Client Satisfaction</p>
          </div>
        </div>

        {/* Client Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {clients.map((client, index) => (
            <div
              key={index}
              className="bg-white border border-ambica-light rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow"
            >
              <div className="mb-4">
                <h3 className="text-heading text-xl font-bold mb-2">
                  {client.name}
                </h3>
                <div className="flex items-center text-ambica-primary font-semibold mb-2">
                  <span className="mr-2">📍</span>
                  {client.location}
                </div>
                <span className="inline-block bg-ambica-secondary bg-opacity-10 text-ambica-secondary px-3 py-1 rounded-full text-sm font-semibold">
                  {client.industry}
                </span>
              </div>

              <p className="text-body mb-4">{client.description}</p>

              <div>
                <h4 className="text-heading font-semibold mb-2">
                  Services Provided:
                </h4>
                <p className="text-body text-sm">{client.services}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Testimonials Section */}
        <div className="mb-16">
          <div className="text-center mb-8">
            <h2 className="text-heading text-3xl font-bold mb-4">
              Client Testimonials
            </h2>
            <p className="text-body">What our clients say about our services</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white border border-ambica-light rounded-lg shadow-lg p-6"
              >
                <div className="mb-4">
                  <span className="text-ambica-secondary text-4xl">"</span>
                </div>
                <p className="text-body mb-6 italic">{testimonial.quote}</p>
                <div className="border-t border-ambica-light pt-4">
                  <h4 className="text-heading font-bold">
                    {testimonial.author}
                  </h4>
                  <p className="text-ambica-primary text-sm">
                    {testimonial.industry}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Industry Distribution */}
        <div className="bg-white border border-ambica-light rounded-lg shadow-lg p-8 mb-16">
          <div className="text-center mb-8">
            <h2 className="text-heading text-2xl font-bold mb-4">
              Industry Distribution
            </h2>
            <p className="text-body">
              Our clients span across multiple industrial sectors
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="bg-ambica-primary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-xl">🔧</span>
              </div>
              <h3 className="text-heading font-semibold mb-2">
                Bearing Industry
              </h3>
              <p className="text-body text-sm">25% of clients</p>
            </div>

            <div className="text-center">
              <div className="bg-ambica-secondary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-xl">🚗</span>
              </div>
              <h3 className="text-heading font-semibold mb-2">Automotive</h3>
              <p className="text-body text-sm">25% of clients</p>
            </div>

            <div className="text-center">
              <div className="bg-ambica-accent text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-xl">🏭</span>
              </div>
              <h3 className="text-heading font-semibold mb-2">
                Heavy Engineering
              </h3>
              <p className="text-body text-sm">25% of clients</p>
            </div>

            <div className="text-center">
              <div className="bg-ambica-primary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-xl">⚡</span>
              </div>
              <h3 className="text-heading font-semibold mb-2">
                Power & Energy
              </h3>
              <p className="text-body text-sm">25% of clients</p>
            </div>
          </div>
        </div>

        {/* Partnership CTA */}
        <div className="bg-ambica-primary text-white rounded-lg p-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Join Our Growing Client Family
          </h2>
          <p className="text-lg mb-6 max-w-2xl mx-auto">
            Experience the quality and precision that has made us the preferred
            manufacturing partner for leading companies
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-ambica-secondary hover:bg-opacity-90 text-white px-8 py-3 rounded-lg font-semibold transition-all">
              Get Quote
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-ambica-primary px-8 py-3 rounded-lg font-semibold transition-all">
              Schedule Visit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Clients;
