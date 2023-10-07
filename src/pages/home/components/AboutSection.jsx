import React from 'react'
import img1 from '../../../assets/img5.webp'
import { Link } from 'react-router-dom'
const AboutSection = () => {
    return (
        <div className='md:grid bg-white flex flex-col grid-cols-2'>
            <div className='p-20 bg-orange-50'>
                <img src={img1} alt="" className='w-full h-full object-contain' />
            </div>
            <div className='flex flex-col justify-center lg:m-20 md:m-5 m-2'>
                <p className="small-heading">About Us</p>
                <h1 className='normal-heading my-5'>Crafting Excellence in Industrial Innovation</h1>
                <p className="text-gray-500">Experience excellence in industrial solutions with Ambica Industries. From bearing rings to textile gears, our ISO 9001:2000 certified company has been delivering top-notch manufacturing and job work services since 1989. Partner with us for all your industrial needs</p>
                <Link to="/about" className='button-link mt-6'>Know More</Link>
            </div>
        </div>
    )
}

export default AboutSection