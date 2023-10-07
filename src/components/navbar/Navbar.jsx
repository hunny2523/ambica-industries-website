import React, { useState } from 'react'
import { Link, NavLink } from 'react-router-dom';
import logo from '../../assets/img4.webp'
import { navbarData } from '../../constants/navbarData';

const Navbar = () => {

    const [isOpen, setIsOpen] = useState(false);


    return (
        <nav className="p-5 bg-black bg-opacity-70 fixed top-0 w-full z-50">
            <div className="container mx-auto">
                <div className="flex justify-between items-center">
                    <Link to="/" className="text-white font-semibold italic text-base font-poppins flex items-center"><img src={logo} alt={navbarData?.brandName} height={55} width={55} /> {navbarData?.brandName}</Link>
                    <div className="md:hidden">
                        <button className="text-white focus:outline-none" onClick={() => setIsOpen(!isOpen)}>
                            {!isOpen ? navbarData?.hamBurgerIcon : navbarData?.closeIcon}
                        </button>
                    </div>
                    <div className="hidden md:flex space-x-4">
                        {
                            navbarData?.navOptions.map((option, index) => {
                                return (
                                    <NavLink to={option?.link} onClick={() => setIsOpen(!open)} className={({ isActive }) => ` ${isActive ? "text-primary" : "text-white"}`} key={index}>
                                        {option?.name}
                                    </NavLink>
                                )
                            })
                        }
                    </div>
                </div>
            </div>
            {isOpen && (
                <div className="md:hidden mt-4">
                    {
                        navbarData?.navOptions.map((option) => {
                            return (
                                <NavLink to={option?.link} onClick={() => setIsOpen(!open)} className={({ isActive }) => ` ${isActive ? "text-red-700" : "text-white"} flex items-center text-lg mt-3`} key={option.key}>
                                    <span className='me-5'>{option?.icon}</span>
                                    <span>{option?.name}</span>
                                </NavLink>
                            )
                        })
                    }
                </div>
            )}
        </nav >

    )
}

export default Navbar