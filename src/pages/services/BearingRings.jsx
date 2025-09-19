import React from "react";

const BearingRings = () => {
  return (
    <div className="bg-ambica-background min-h-screen py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-heading text-4xl md:text-5xl font-bold mb-6">
            Bearing Rings Manufacturing
          </h1>
          <p className="text-body text-lg max-w-3xl mx-auto">
            High-precision bearing rings for industrial applications with strict
            quality standards
          </p>
        </div>

        <div className="bg-white border border-ambica-light rounded-lg shadow-lg p-8 text-center">
          <h2 className="text-heading text-2xl font-bold mb-4">Coming Soon</h2>
          <p className="text-body mb-6">
            Detailed information about our bearing rings manufacturing services
            will be available soon.
          </p>
          <button className="bg-ambica-primary hover:bg-opacity-90 text-white px-6 py-3 rounded-lg font-semibold transition-all">
            Contact for Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default BearingRings;
