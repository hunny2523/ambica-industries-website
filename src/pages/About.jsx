import React, { useEffect, useState } from "react";

// Import images
import img6 from "../assets/img6.webp";
import contentSide from "../assets/content-side.jpg";
import download from "../assets/download.jpg";

const About = () => {
  const [isVisible, setIsVisible] = useState({});
  const [activeTab, setActiveTab] = useState("story");

  useEffect(() => {
    setTimeout(() => setIsVisible({ header: true }), 100);
    setTimeout(() => setIsVisible((prev) => ({ ...prev, content: true })), 300);
    setTimeout(
      () => setIsVisible((prev) => ({ ...prev, leadership: true })),
      500
    );
    setTimeout(() => setIsVisible((prev) => ({ ...prev, mission: true })), 700);
  }, []);

  const tabContent = {
    story: {
      title: "Our Story",
      content: [
        "Ambica Industries is a professionally managed multi-discipline industrial organization with main interest in design, manufacturing, and job work for well-known companies in the Bearing industry.",
        "Our ISO 9001:2000 Certified company was established in the year 1989. We broadly deal in the production of Bearing Rings, Brake Drums, Textile Gears, and other Job Work widely applicable in Industrial sectors like Threading, Grooving, Boring, and Automotive Sectors.",
        "Recently we have established our new unit of fabrication and we are also moving ahead in that industrial sector.",
      ],
    },
    vision: {
      title: "Our Vision",
      content: [
        "To continue with an unyielding focus on the future and commitment to increase global opportunities while fostering the highest quality standards and award-winning service.",
        "We aim to be the leading precision manufacturing company in India, known for innovation, quality, and customer satisfaction.",
        "Our vision encompasses sustainable growth, technological advancement, and creating value for all stakeholders.",
      ],
    },
    values: {
      title: "Our Values",
      content: [
        "Quality First: We maintain the highest standards in everything we do, ensuring every product meets or exceeds customer expectations.",
        "Innovation: Continuous improvement and adoption of latest technologies to stay ahead in the competitive market.",
        "Integrity: Honest and transparent business practices that build trust with our customers and partners.",
        "Excellence: Striving for perfection in every aspect of our operations, from design to delivery.",
      ],
    },
  };

  return (
    <div className="bg-ambica-background min-h-screen mobile-section">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section - Mobile First */}
        <div
          className={`text-center mb-12 sm:mb-16 lg:mb-20 ${
            isVisible.header ? "animate-fade-in-up" : "opacity-0"
          }`}
        >
          <h1 className="text-heading mobile-text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
            About Ambica Industries
          </h1>
          <div className="w-20 sm:w-32 h-1 bg-ambica-secondary mx-auto mb-4 sm:mb-6"></div>
          <p className="text-body mobile-text-base sm:text-lg md:text-xl max-w-4xl mx-auto leading-relaxed">
            A professionally managed multi-discipline industrial organization
            with expertise in precision manufacturing since 1989
          </p>
        </div>

        {/* Hero Section with Image - Mobile First */}
        <div
          className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 mb-12 sm:mb-16 lg:mb-20 items-center ${
            isVisible.content ? "animate-fade-in-up" : "opacity-0"
          }`}
        >
          <div className="animate-fade-in-left order-2 lg:order-1">
            <div className="relative">
              <img
                src={img6}
                alt="Ambica Industries Facility"
                className="mobile-img h-64 sm:h-80 md:h-96 object-cover shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-ambica-primary/30 to-ambica-secondary/30 rounded-lg sm:rounded-xl md:rounded-2xl"></div>

              {/* Floating Achievement Badges - Mobile Optimized */}
              <div className="absolute top-3 left-3 sm:top-6 sm:left-6 bg-white rounded-lg sm:rounded-xl p-2 sm:p-4 shadow-lg animate-float">
                <div className="text-center">
                  <p className="text-lg sm:text-2xl font-bold text-ambica-primary">
                    1989
                  </p>
                  <p className="text-xs text-body">Established</p>
                </div>
              </div>

              <div
                className="absolute bottom-3 right-3 sm:bottom-6 sm:right-6 bg-white rounded-lg sm:rounded-xl p-2 sm:p-4 shadow-lg animate-float"
                style={{ animationDelay: "1s" }}
              >
                <div className="text-center">
                  <p className="text-sm sm:text-lg font-bold text-ambica-accent">
                    ISO
                  </p>
                  <p className="text-xs text-body">9001:2000</p>
                </div>
              </div>
            </div>
          </div>

          {/* Tabbed Content - Mobile First */}
          <div className="animate-fade-in-right order-1 lg:order-2">
            {/* Tab Navigation - Mobile Optimized */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2 mb-6 sm:mb-8">
              {Object.keys(tabContent).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`mobile-btn transition-all duration-300 hover-lift ${
                    activeTab === tab
                      ? "bg-ambica-primary text-white shadow-lg"
                      : "bg-white text-body border border-ambica-light hover:border-ambica-primary hover:text-ambica-primary"
                  }`}
                >
                  {tabContent[tab].title}
                </button>
              ))}
            </div>

            {/* Tab Content - Mobile Optimized */}
            <div className="bg-white border border-ambica-light mobile-card shadow-lg">
              <div className="mobile-padding">
                <h3 className="text-heading mobile-text-xl sm:text-2xl font-bold mb-4 sm:mb-6">
                  {tabContent[activeTab].title}
                </h3>
                <div className="space-y-3 sm:space-y-4">
                  {tabContent[activeTab].content.map((paragraph, index) => (
                    <p
                      key={index}
                      className="text-body mobile-text-sm sm:text-base leading-relaxed"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Company Details - Mobile First */}
        <div
          className={`bg-white border border-ambica-light mobile-card shadow-xl mb-12 sm:mb-16 lg:mb-20 ${
            isVisible.content ? "animate-fade-in-up" : "opacity-0"
          }`}
        >
          <div className="mobile-padding">
            <div className="text-center mb-8 sm:mb-12">
              <h2 className="text-heading mobile-text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">
                Company Overview
              </h2>
              <div className="w-16 sm:w-24 h-1 bg-ambica-secondary mx-auto"></div>
            </div>

            <div className="grid mobile-grid-1 sm:mobile-grid-2 lg:mobile-grid-3 gap-4 sm:gap-6 lg:gap-8">
              {[
                {
                  icon: "🏭",
                  title: "Established",
                  value: "1989",
                  desc: "Over 35 years of experience",
                  color: "bg-ambica-primary",
                },
                {
                  icon: "📏",
                  title: "Plot Area",
                  value: "25,000",
                  desc: "Square feet facility",
                  color: "bg-ambica-secondary",
                },
                {
                  icon: "🏢",
                  title: "Built-up Area",
                  value: "8,000",
                  desc: "Square feet production",
                  color: "bg-ambica-accent",
                },
                {
                  icon: "👥",
                  title: "Skilled Workers",
                  value: "12",
                  desc: "Professional team",
                  color: "bg-ambica-primary",
                },
                {
                  icon: "💻",
                  title: "Programmers",
                  value: "5",
                  desc: "20+ years experience",
                  color: "bg-ambica-secondary",
                },
                {
                  icon: "🏆",
                  title: "Certification",
                  value: "ISO",
                  desc: "9001:2000 Certified",
                  color: "bg-ambica-accent",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="text-center group hover-lift mobile-card"
                >
                  <div
                    className={`${item.color} text-white w-16 h-16 sm:w-20 sm:h-20 rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <span className="mobile-text-lg sm:text-2xl">
                      {item.icon}
                    </span>
                  </div>
                  <h3 className="text-heading font-bold mb-1 mobile-text-sm sm:text-base">
                    {item.title}
                  </h3>
                  <p className="mobile-text-xl sm:text-2xl md:text-3xl font-bold text-ambica-primary mb-1">
                    {item.value}
                  </p>
                  <p className="text-body text-xs sm:text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Leadership Team - Mobile First */}
        <div
          className={`mb-12 sm:mb-16 lg:mb-20 ${
            isVisible.leadership ? "animate-fade-in-up" : "opacity-0"
          }`}
        >
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-heading mobile-text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">
              Leadership Team
            </h2>
            <div className="w-16 sm:w-24 h-1 bg-ambica-secondary mx-auto mb-3 sm:mb-4"></div>
            <p className="text-body mobile-text-base sm:text-lg">
              Experienced leaders driving innovation and excellence
            </p>
          </div>

          <div className="grid mobile-grid-1 md:mobile-grid-3 gap-4 sm:gap-6 lg:gap-8">
            {[
              {
                name: "Mr. Arvind M. Patel",
                position: "Managing Director (Operations)",
                phone: "+91-9879764304",
                color: "border-ambica-primary",
                bgColor: "bg-ambica-primary",
              },
              {
                name: "Mr. Hitesh A. Patel",
                position: "Technical Director (Production)",
                phone: "+91-9879764307",
                color: "border-ambica-secondary",
                bgColor: "bg-ambica-secondary",
              },
              {
                name: "Mr. Raship A. Patel",
                position: "Technical Director (Production)",
                phone: "+91-9724475099",
                color: "border-ambica-accent",
                bgColor: "bg-ambica-accent",
              },
            ].map((leader, index) => (
              <div
                key={index}
                className={`bg-white border-2 ${leader.color} mobile-card shadow-lg text-center hover-lift group`}
              >
                <div className="mobile-padding">
                  <div
                    className={`${leader.bgColor} text-white w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <span className="mobile-text-lg sm:text-2xl font-bold">
                      {leader.name.split(" ")[1][0]}
                    </span>
                  </div>
                  <h3 className="text-heading mobile-text-base sm:text-lg font-bold mb-2">
                    {leader.name}
                  </h3>
                  <p className="text-ambica-primary font-semibold mb-3 mobile-text-sm sm:text-base">
                    {leader.position}
                  </p>
                  <div className="flex items-center justify-center text-body">
                    <svg
                      className="w-3 h-3 sm:w-4 sm:h-4 mr-2 flex-shrink-0"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                    </svg>
                    <span className="text-xs sm:text-sm">{leader.phone}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mission & Vision Cards - Mobile First */}
        <div
          className={`grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-12 sm:mb-16 lg:mb-20 ${
            isVisible.mission ? "animate-fade-in-up" : "opacity-0"
          }`}
        >
          <div className="gradient-bg-primary text-white mobile-card relative overflow-hidden">
            <div className="absolute top-0 right-0 w-20 h-20 sm:w-32 sm:h-32 bg-white/10 rounded-full -translate-y-10 translate-x-10 sm:-translate-y-16 sm:translate-x-16"></div>
            <div className="relative z-10 mobile-padding">
              <div className="mb-4 sm:mb-6">
                <div className="bg-white/20 w-12 h-12 sm:w-16 sm:h-16 rounded-lg sm:rounded-xl flex items-center justify-center mb-3 sm:mb-4">
                  <span className="mobile-text-lg sm:text-2xl">🎯</span>
                </div>
                <h3 className="mobile-text-xl sm:text-2xl font-bold mb-3 sm:mb-4">
                  Our Mission
                </h3>
              </div>
              <p className="mobile-text-sm sm:text-base leading-relaxed">
                To deliver enhanced solutions and performance that positively
                impact our customers' bottom line through skill, persistence,
                and world-class manufacturing capabilities while maintaining the
                highest quality standards.
              </p>
            </div>
          </div>

          <div className="bg-white border border-ambica-light mobile-card shadow-xl relative overflow-hidden hover-lift">
            <div className="absolute top-0 right-0 w-20 h-20 sm:w-32 sm:h-32 bg-ambica-background rounded-full -translate-y-10 translate-x-10 sm:-translate-y-16 sm:translate-x-16"></div>
            <div className="relative z-10 mobile-padding">
              <div className="mb-4 sm:mb-6">
                <div className="bg-ambica-secondary w-12 h-12 sm:w-16 sm:h-16 rounded-lg sm:rounded-xl flex items-center justify-center mb-3 sm:mb-4">
                  <span className="mobile-text-lg sm:text-2xl text-white">
                    🚀
                  </span>
                </div>
                <h3 className="text-heading mobile-text-xl sm:text-2xl font-bold mb-3 sm:mb-4">
                  Our Vision
                </h3>
              </div>
              <p className="text-body mobile-text-sm sm:text-base leading-relaxed">
                To continue with an unyielding focus on the future and
                commitment to increase global opportunities while fostering the
                highest quality standards and award-winning service for our
                customers worldwide.
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section - Mobile First */}
        <div className="gradient-bg-primary text-white mobile-card text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute animate-shimmer w-full h-full"></div>
          </div>

          <div className="relative z-10 mobile-padding">
            <h2 className="mobile-text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">
              Partner With Industry Leaders
            </h2>
            <p className="mobile-text-base sm:text-lg mb-6 sm:mb-8 max-w-2xl mx-auto text-opacity-90">
              Join hands with Ambica Industries for precision manufacturing
              solutions backed by decades of experience and unwavering
              commitment to quality.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <button className="mobile-btn bg-ambica-secondary hover:bg-opacity-90 text-white transition-all duration-300 hover-lift">
                Start Partnership
              </button>
              <button className="mobile-btn border-2 border-white text-white hover:bg-white hover:text-ambica-primary transition-all duration-300 hover-lift">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
