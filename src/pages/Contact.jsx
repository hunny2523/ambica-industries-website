import React from "react";

const Contact = () => {
  return (
    <div className="bg-ambica-background min-h-screen py-16">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-heading text-4xl md:text-5xl font-bold mb-6">
            Contact Us
          </h1>
          <p className="text-body text-lg max-w-3xl mx-auto">
            Get in touch with our team for precision manufacturing solutions and
            technical consultation
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white border border-ambica-light rounded-lg shadow-lg p-8">
            <h2 className="text-heading text-2xl font-bold mb-6">
              Send Us a Message
            </h2>

            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-body font-semibold mb-2">
                    First Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-ambica-light rounded-lg focus:outline-none focus:border-ambica-primary"
                    placeholder="Enter your first name"
                  />
                </div>
                <div>
                  <label className="block text-body font-semibold mb-2">
                    Last Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-ambica-light rounded-lg focus:outline-none focus:border-ambica-primary"
                    placeholder="Enter your last name"
                  />
                </div>
              </div>

              <div>
                <label className="block text-body font-semibold mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  className="w-full px-4 py-3 border border-ambica-light rounded-lg focus:outline-none focus:border-ambica-primary"
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <label className="block text-body font-semibold mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  className="w-full px-4 py-3 border border-ambica-light rounded-lg focus:outline-none focus:border-ambica-primary"
                  placeholder="Enter your phone number"
                />
              </div>

              <div>
                <label className="block text-body font-semibold mb-2">
                  Company Name
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 border border-ambica-light rounded-lg focus:outline-none focus:border-ambica-primary"
                  placeholder="Enter your company name"
                />
              </div>

              <div>
                <label className="block text-body font-semibold mb-2">
                  Service Interest
                </label>
                <select className="w-full px-4 py-3 border border-ambica-light rounded-lg focus:outline-none focus:border-ambica-primary">
                  <option>Select a service</option>
                  <option>CNC Machining</option>
                  <option>Bearing Rings</option>
                  <option>Brake Drums</option>
                  <option>Textile Gears</option>
                  <option>Custom Job Work</option>
                  <option>Fabrication</option>
                  <option>General Inquiry</option>
                </select>
              </div>

              <div>
                <label className="block text-body font-semibold mb-2">
                  Message
                </label>
                <textarea
                  rows="4"
                  className="w-full px-4 py-3 border border-ambica-light rounded-lg focus:outline-none focus:border-ambica-primary"
                  placeholder="Tell us about your requirements..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-ambica-primary hover:bg-opacity-90 text-white py-3 rounded-lg font-semibold transition-all"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Company Details */}
            <div className="bg-white border border-ambica-light rounded-lg shadow-lg p-8">
              <h2 className="text-heading text-2xl font-bold mb-6">
                Company Information
              </h2>

              <div className="space-y-4">
                <div className="flex items-start">
                  <span className="text-ambica-primary text-xl mr-4 mt-1">
                    📍
                  </span>
                  <div>
                    <h3 className="text-heading font-semibold mb-1">Address</h3>
                    <p className="text-body">
                      909/7 GIDC Makarpura,
                      <br />
                      Vadodara – 390011,
                      <br />
                      Gujarat, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <span className="text-ambica-primary text-xl mr-4 mt-1">
                    📞
                  </span>
                  <div>
                    <h3 className="text-heading font-semibold mb-1">
                      Phone Numbers
                    </h3>
                    <p className="text-body">
                      +91 265 2632661
                      <br />
                      +91 265 2634305
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <span className="text-ambica-primary text-xl mr-4 mt-1">
                    ✉️
                  </span>
                  <div>
                    <h3 className="text-heading font-semibold mb-1">Email</h3>
                    <p className="text-body">ambica909@yahoo.com</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Leadership Contacts */}
            <div className="bg-white border border-ambica-light rounded-lg shadow-lg p-8">
              <h2 className="text-heading text-2xl font-bold mb-6">
                Direct Contacts
              </h2>

              <div className="space-y-6">
                <div className="border-l-4 border-ambica-primary pl-4">
                  <h3 className="text-heading font-bold">
                    Mr. Arvind M. Patel
                  </h3>
                  <p className="text-ambica-primary font-semibold">
                    Managing Director (Operations)
                  </p>
                  <p className="text-body">📱 +91-9879764304</p>
                </div>

                <div className="border-l-4 border-ambica-secondary pl-4">
                  <h3 className="text-heading font-bold">
                    Mr. Hitesh A. Patel
                  </h3>
                  <p className="text-ambica-secondary font-semibold">
                    Technical Director (Production)
                  </p>
                  <p className="text-body">📱 +91-9879764307</p>
                </div>

                <div className="border-l-4 border-ambica-accent pl-4">
                  <h3 className="text-heading font-bold">
                    Mr. Raship A. Patel
                  </h3>
                  <p className="text-ambica-accent font-semibold">
                    Technical Director (Production)
                  </p>
                  <p className="text-body">📱 +91-9724475099</p>
                </div>
              </div>
            </div>

            {/* Business Hours */}
            <div className="bg-ambica-primary text-white rounded-lg p-8">
              <h2 className="text-2xl font-bold mb-6">Business Hours</h2>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span>Monday - Friday:</span>
                  <span className="font-semibold">8:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday:</span>
                  <span className="font-semibold">8:00 AM - 2:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday:</span>
                  <span className="font-semibold">Closed</span>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-white border-opacity-20">
                <p className="text-sm">
                  For urgent inquiries, please contact our directors directly
                  using the mobile numbers provided above.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Location Map Placeholder */}
        <div className="mt-16 bg-white border border-ambica-light rounded-lg shadow-lg p-8">
          <div className="text-center">
            <h2 className="text-heading text-2xl font-bold mb-4">
              Visit Our Facility
            </h2>
            <p className="text-body mb-6">
              Located in GIDC Makarpura, Vadodara - One of Gujarat's premier
              industrial areas
            </p>

            {/* Map placeholder - you can integrate Google Maps or similar */}
            <div className="bg-ambica-background border-2 border-dashed border-ambica-light rounded-lg h-64 flex items-center justify-center">
              <div className="text-center">
                <span className="text-4xl text-ambica-primary mb-4 block">
                  🗺️
                </span>
                <p className="text-body">
                  Interactive map integration coming soon
                </p>
                <p className="text-ambica-primary font-semibold">
                  GIDC Makarpura, Vadodara, Gujarat
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
