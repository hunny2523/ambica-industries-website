import React, { useEffect, useState } from 'react'
import img1 from '../../../assets/img1.webp'
import img2 from '../../../assets/img2.webp'
import img3 from '../../../assets/img3.webp'
import img4 from '../../../assets/img4.webp'

const Landing = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const slides = [img1, img2, img3, img4]

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
        }, 3000);

        return () => {
            clearInterval(timer);
        };
    }, []);

    const prevSlide = () => {
        const isFirstSlide = currentIndex === 0;
        const newIndex = isFirstSlide ? slides.length - 1 : currentIndex - 1;
        setCurrentIndex(newIndex);
    };

    const nextSlide = () => {
        const isLastSlide = currentIndex === slides.length - 1;
        const newIndex = isLastSlide ? 0 : currentIndex + 1;
        setCurrentIndex(newIndex);
    };

    return (
        <div className=' h-screen w-full relative group '>
            <div style={{ backgroundImage: `url(${slides[currentIndex]})` }} className='bg-black w-full h-full flex justify-center flex-col items-center text-white  rounded-b-2xl  bg-center bg-cover duration-500'>
                <span className='md:text-5xl text-4xl font-bold z-10'>Welcome to Ambica Industries</span>
                <span className='text-2xl mt-3 font-semibold z-10'>Your trusted partner in the Bearing industry</span>
            </div>
            <div className="absolute  w-full h-full top-0 left-0 bg-black bg-opacity-60"></div>
            <div className='hidden group-hover:block absolute top-[50%] -translate-x-0 translate-y-[-50%] left-5 text-2xl rounded-full p-2 bg-black/20 text-white cursor-pointer'>
                <svg onClick={prevSlide} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 9l-3 3m0 0l3 3m-3-3h7.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            </div>
            <div className='hidden group-hover:block absolute top-[50%] -translate-x-0 translate-y-[-50%] right-5 text-2xl rounded-full p-2 bg-black/20 text-white cursor-pointer' >
                <svg onClick={nextSlide} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12.75 15l3-3m0 0l-3-3m3 3h-7.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            </div>
        </div>
    )
}

export default Landing