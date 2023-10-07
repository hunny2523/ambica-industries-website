import React from 'react';
import bgImg from '../../../assets/img4.webp'
import styles from './customers.module.css'
const Customers = () => {
    const customerList = [
        'FAG India - Vadodara',
        'Rolex Rings Pvt Ltd – Rajkot',
        'Agrasen Engg. Ind. Ltd.–Jaipur',
        'WatherFord (India) Pvt Ltd – Vadodara',
        'IMP Powers Ltd. – Salvasa',
        'Electrothem – Ahmedabad',
        'JVS Engineers – Vadodara',
        'Mcnally Sayaji Engineering Limited - Vadodara',
    ];

    return (
        <div className={`${styles.customerSection} `}>
            <h2 className="text-4xl font-semibold mb-6 text-white pt-10 text-center">Our Existing Customers</h2>
            <ul className="grid grid-cols-2 gap-4 my-14  container mx-auto">
                {customerList.map((customer, index) => (
                    <li
                        key={index}
                        className="bg-white p-4 rounded-lg shadow-md flex items-center space-x-4"
                    >
                        {/* You can use an icon or photo here if needed */}
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-6 w-6 text-indigo-500"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                            />
                        </svg>
                        <span className="text-lg">{customer}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Customers;
