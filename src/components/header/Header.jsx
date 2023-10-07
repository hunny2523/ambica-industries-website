import React from 'react'
import Image1 from '../../assets/img2.webp'
const Header = ({ heading }) => {
    return (
        <div className='h-72 relative overflow-hidden '>
            <img src={Image1} alt="" className='h-full brightness-50 w-full object-cover' />
            <h1 className='text-center absolute left-1/2 sm:text-5xl text-3xl -translate-x-1/2 top-1/2 text-white'>{heading}<span className='font-semibold '> Ambica Industries</span> </h1>
        </div>
    )
}

export default Header
