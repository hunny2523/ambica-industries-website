import React from 'react';
import Image1 from '../../assets/img1.webp'; // Import your images
import Image2 from '../../assets/img2.webp'; // Add your CSS file for custom styling
import Image3 from '../../assets/img3.webp'; // Add your CSS file for custom styling
import Image4 from '../../assets/img4.webp'; // Add your CSS file for custom styling
import Image5 from '../../assets/pngImg.png'; // Add your CSS file for custom styling
import Header from '../../components/header/Header';

const AboutUs = () => {
    return (
        <div className="bg-gray-100">
            <Header heading={"About"} />


            <section className="bg-white py-10">
                <div className="container mx-auto flex  flex-col-reverse md:flex-row items-center justify-center">
                    <div className="md:w-1/2">
                        <h2 className="text-2xl font-semibold mb-4">Your Trusted Partner in the Bearing Industry</h2>
                        <p className="text-gray-500">
                            Ambica Industries is a renowned multi-discipline industrial organization specializing in the design, manufacturing, and job work for well-known companies in the bearing industry. With over 30 years of experience and an ISO 9001:2000 certification, we are committed to providing top-notch products and services.
                        </p>
                        <h2 className="text-2xl font-semibold my-4">Unmatched Expertise and Capabilities</h2>
                        <p className="text-gray-500">
                            Our dedicated team of qualified programmers and skilled workers ensures that each product we manufacture meets the highest standards of quality. With 5 professionals boasting over 20 years of experience, our expertise spans various industrial sectors including threading, growing, boring, and automotive.
                        </p>
                    </div>
                    <div className="md:w-1/2 grid grid-cols-2 gap-md-4 gap-2 md:p-10  md:mb-0">
                        <img src={Image1} alt="Trusted Partner" className="rounded-lg shadow-md" />
                        <img src={Image2} alt="Unmatched Expertise" className="rounded-lg shadow-md" />
                        <img src={Image5} alt="Unmatched Expertise" className="rounded-lg ms-auto" />
                        <img src={Image4} alt="Unmatched Expertise" className="rounded-lg shadow-md" />
                    </div>
                </div>
            </section>
            <section className="bg-white pb-16">
                <div className="container mx-auto flex flex-col md:flex-row items-center justify-center">
                    <div className="relative shrink-0  mb-8 md:mb-0">
                        <img src={Image1} alt="Trusted Partner" className=" max-h-64   object-contain rounded-lg shadow-md" />
                    </div>
                    <div className="md:ms-20">
                        <h2 className="text-2xl font-semibold mb-4">Precision engineering for your specific needs</h2>
                        <p className="text-gray-500">
                            At Ambica Industries, we pride ourselves on our ability to produce a wide range of products including bearing rings, break drums, textile gears, and other job work tailored to your unique requirements. Our state-of-the-art facility spans across a plot area of 25,000 sq. ft., with a built-up area of 8,000 sq. ft., ensuring ample space for seamless production processes.
                        </p>
                    </div>
                </div>
            </section>

            <section className="bg-gray-100 py-16">
                <div className="container mx-auto flex flex-col md:flex-row-reverse items-center justify-center">
                    <div className="relative shrink-0  mb-8 md:mb-0">
                        <img src={Image1} alt="Trusted Partner" className=" max-h-64   object-contain rounded-lg shadow-md" />
                    </div>
                    <div className="md:me-20">
                        <h2 className="text-2xl font-semibold mb-4">Trustworthy partnerships built on quality</h2>
                        <p className="text-gray-500">
                            We have established long-standing partnerships with renowned companies in the bearing industry who rely on us for their manufacturing needs. Our commitment to delivering excellence has earned us a reputation for reliability and trustworthiness.
                        </p>
                    </div>
                </div>
            </section>

            <section className="bg-white py-16">
                <div className="container mx-auto flex flex-col md:flex-row items-center justify-center">
                    <div className="relative shrink-0  mb-8 md:mb-0">
                        <img src={Image1} alt="Trusted Partner" className=" max-h-64   object-contain rounded-lg shadow-md" />
                    </div>
                    <div className="md:ms-20">
                        <h2 className="text-2xl font-semibold mb-4">Choose Ambica Industries for your industrial manufacturing needs</h2>
                        <p className="text-gray-500">
                            With our extensive experience, cutting-edge technology, and skilled workforce, we are confident in our ability to deliver superior products that drive your business forward. Contact us today to discuss how we can meet your specific requirements and exceed your expectations.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AboutUs;
