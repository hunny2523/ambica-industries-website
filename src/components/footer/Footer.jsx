import React from 'react';
import Image1 from '../../assets/pngImg.png'
import { Link } from 'react-router-dom';
const Footer = () => {
    return (
        <footer className="bg-gray-800 fixed bottom-0 w-full -z-10 pt-10 text-white" style={{ height: "25rem" }}>
            <div className="container flex flex-col justify-between h-full mx-auto py-4 px-8">
                <div className="flex flex-wrap ">
                    <div className="w-full md:w-1/3 ">
                        <img src={Image1} alt={"Ambica Industries"} height={100} width={100} />
                        <h3 className="sm:text-xl text-sm font-bold">Ambica Industries</h3>
                        <p className="mt-2 ms:text-lg text-sm">  Ambica Industries<br />
                            909/7 GIDC Makarpura,<br />
                            Vadodara – 390011,<br />
                            Gujarat, India</p>
                    </div>
                    <div className="w-full md:w-1/3 flex flex-col md:mt-0 mt-5 md:items-center">
                        <h3 className="md:text-xl text-sm font-bold">Quick Links</h3>
                        <div className="mt-2 flex justify-center flex-col md:justify-start">
                            <Link to="/" className="text-white mr-4">
                                Home
                            </Link>
                            <Link to="/about" className="text-white">
                                About Us
                            </Link>
                            <Link to="/products" className="text-white mr-4">
                                Machinery
                            </Link>
                            <Link to="/contact" className="text-white mr-4">
                                Contact Us
                            </Link>
                        </div>
                    </div>
                    <div className="w-full md:w-1/3 flex flex-col md:mt-0 mt-5 md:items-end ">
                        <div>
                            <h3 className="md:text-xl text-sm font-bold">Contact Us</h3>
                            <p className="mt-2 flex items-center"> contact@ambicaIndustries.in</p>
                            <p className=" flex items-center"> info@ambicaIndustries.in</p>
                            <p className='mt-2 flex items-center'>+91 8200824960</p>
                            <h3 className="md:text-xl text-sm font-bold mt-2">Sales team</h3>
                            <p className="mt-2 flex items-center">sales@ambicaIndustries.in</p>

                        </div>
                    </div>

                </div>
                <div>
                    <hr className="my-4 border-gray-700 " />
                    <div className="text-center md:text-base text-xs">
                        <p>&copy; 2021 Ambica Industries. All rights reserved.</p>
                    </div>
                </div>
            </div>
        </footer>

    );
};

export default Footer;
