import React from 'react';
import { NavLink } from 'react-router';
import logo from '../../assets/logo.png'
import { FaGithub } from "react-icons/fa";
import Loader from '../Loader/Loader';


const Header = () => {
    const links = <>
    <li><NavLink to={'/'}>Home</NavLink></li>
    <li><NavLink to={'/apps'}>Apps</NavLink></li>
    <li><NavLink to={'/installation'}>Installation</NavLink></li>
    </>
    return (
        <div>
            <div className="navbar bg-base-100 shadow-sm">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow font-semibold text-lg">
                            {links}
                        </ul>
                    </div>
                    <div>
                        <NavLink to={'/'} className='text-lg primary-color font-bold flex items-center gap-2'>
                            <img className='w-10' src={logo} alt="" />
                            <p>Hero Store</p>
                        </NavLink>
                    </div>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1 font-semibold">
                        {links}
                    </ul>
                </div>
                <div className="navbar-end">
                    <a target='_blank' href='https://github.com/Dark-Fahim' className="btn bg-linear-to-r from-[#632EE3] to-[#9F62F2] text-white font-semibold"><FaGithub/> Contribute</a>
                </div>
            </div>
        </div>
    );
};

export default Header;