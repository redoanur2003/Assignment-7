import React from 'react';
import './Nav.css'
const NavBar = () => {
    return (
        <section>
            <div className={`navbar bg-white shadow flex`}>
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost md:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content  bg-white rounded-box z-1 mt-3 w-52 p-2 shadow">
                            <li><a>Home</a></li>
                            <li><a>FAQ</a></li>
                            <li><a>Changelog</a></li>
                            <li><a>Blog</a></li>
                            <li><a>Download</a></li>
                            <li><a>Contact</a></li>
                        </ul>
                    </div>
                    <h3 className={`ml-4 text-black font-bold text-2xl`}>CS — Ticket System</h3>
                </div>
                <div className={`flex justify-between`}>
                    <div className={`hidden md:flex`}>
                        <ul className={`flex gap-x-7 justify-around px-1 items-center`}>
                            <li><a>Home</a></li>
                            <li><a>FAQ</a></li>
                            <li><a>Changelog</a></li>
                            <li><a>Blog</a></li>
                            <li><a>Download</a></li>
                            <li><a>Contact</a></li>
                        </ul>
                    </div>
                    <button className={`btn nav-btn ml-5`}> + New Ticket</button>

                </div>
            </div>
        </section>
    );
};

export default NavBar;