import React from 'react';

const WhyUs = () => {
    return (
        <section className="bg-white py-16">
            <div className="container mx-auto  ">
                <h2 className="small-heading">Why Choose Us</h2>
                <h1 className='normal-heading xl:w-2/5 lg:w-3/5 sm:w-2/3 my-5'>Crafted with Precision, Driven by Excellence</h1>
                <div className="grid grid-cols-2 lg:grid-cols-4 my-10 gap-lg-10 gap-5">
                    <div className="py-8 px-5 border  rounded-lg transform hover:scale-105 transition duration-300">
                        <div className="mb-4">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
                            </svg>
                        </div>
                        <h3 className="text-2xl font-semibold mb-4">Experience</h3>
                        <p className="text-gray-500">
                            With over three decades of experience, Ambica Industries is a pioneer in the design, manufacturing, and job work for the Bearing industry.
                        </p>
                    </div>
                    <div className="py-8 px-5 border  rounded-lg transform hover:scale-105 transition duration-300">
                        <div className="mb-4">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M11.35 3.836c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m8.9-4.414c.376.023.75.05 1.124.08 1.131.094 1.976 1.057 1.976 2.192V16.5A2.25 2.25 0 0118 18.75h-2.25m-7.5-10.5H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V18.75m-7.5-10.5h6.375c.621 0 1.125.504 1.125 1.125v9.375m-8.25-3l1.5 1.5 3-3.75" />
                            </svg>
                        </div>
                        <h3 className="text-2xl font-semibold mb-4">Quality</h3>
                        <p className="text-gray-500">
                            We are ISO 9001:2000 certified, upholding the highest quality standards in all our products and services. Your satisfaction is our priority.
                        </p>
                    </div>
                    <div className="py-8 px-5 border rounded-lg transform hover:scale-105 transition duration-300">
                        <div className="mb-4">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
                            </svg>

                        </div>
                        <h3 className="text-2xl font-semibold mb-4">Expert Team</h3>
                        <p className="text-gray-500">
                            Our team comprises 5 qualified programmers with over 20 years of experience and 18 skilled workers dedicated to excellence.
                        </p>
                    </div>
                    <div className="py-8 px-5 border rounded-lg transform hover:scale-105 transition duration-300">
                        <div className="mb-4">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 21v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21m0 0h4.5V3.545M12.75 21h7.5V10.75M2.25 21h1.5m18 0h-18M2.25 9l4.5-1.636M18.75 3l-1.5.545m0 6.205l3 1m1.5.5l-1.5-.5M6.75 7.364V3h-3v18m3-13.636l10.5-3.819" />
                            </svg>


                        </div>
                        <h3 className="text-2xl font-semibold mb-4">Our Facilities</h3>
                        <p className="text-gray-500">
                            Established in 1989, we have continued to expand and innovate. Our plot area spans 25,000.00 Sq. Ft., with a built-up area of 8,000.00 Sq. Ft.
                        </p>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default WhyUs;
