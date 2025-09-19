import React from "react";

const Home = () => {
  return (
    <div className="bg-ambica-background min-h-screen">
      {/* Hero Section */}
      <section className="bg-ambica-primary text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Precision Manufacturing Since 1989
          </h1>
          <p className="text-xl mb-8 text-opacity-90">
            Professional CNC machining, bearing rings, and industrial components
            with ISO 9001:2000 certification
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-ambica-secondary hover:bg-opacity-90 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all">
              View Our Capabilities
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-ambica-primary px-8 py-4 rounded-lg text-lg font-semibold transition-all">
              Contact Us Today
            </button>
          </div>
        </div>
      </section>

      {/* Key Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <h3 className="text-3xl font-bold text-ambica-primary mb-2">
                35+
              </h3>
              <p className="text-body">Years Experience</p>
            </div>
            <div>
              <h3 className="text-3xl font-bold text-ambica-primary mb-2">
                10+
              </h3>
              <p className="text-body">CNC Machines</p>
            </div>
            <div>
              <h3 className="text-3xl font-bold text-ambica-primary mb-2">
                ISO
              </h3>
              <p className="text-body">9001:2000 Certified</p>
            </div>
            <div>
              <h3 className="text-3xl font-bold text-ambica-primary mb-2">
                25K
              </h3>
              <p className="text-body">Sq. Ft. Facility</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 bg-ambica-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-heading text-3xl md:text-4xl font-bold mb-4">
              Our Core Services
            </h2>
            <p className="text-body text-lg max-w-2xl mx-auto">
              Specialized manufacturing and machining services for industrial
              applications
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "CNC Machining",
                description:
                  "Precision CNC turning and milling with advanced machinery",
              },
              {
                title: "Bearing Rings",
                description:
                  "High-quality bearing rings for industrial applications",
              },
              {
                title: "Brake Drums",
                description: "Precision brake drums for automotive sector",
              },
              {
                title: "Textile Gears",
                description: "Specialized gears for textile industry machinery",
              },
              {
                title: "Custom Job Work",
                description: "Threading, grooving, boring and custom machining",
              },
              {
                title: "Fabrication",
                description:
                  "New fabrication unit for diverse industrial needs",
              },
            ].map((service, index) => (
              <div
                key={index}
                className="bg-white border border-ambica-light rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow"
              >
                <h3 className="text-heading text-xl font-bold mb-3">
                  {service.title}
                </h3>
                <p className="text-body mb-4">{service.description}</p>
                <button className="bg-ambica-secondary hover:bg-opacity-90 text-white px-4 py-2 rounded font-semibold transition-all">
                  Learn More
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
