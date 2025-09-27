import React from 'react';
import facebook from './Vector.png'
import mail from './Vector (1).png'
import x from './fi_5969020.png'
import link from './Group.png'

const Footer = () => {
    return (
        <div>
            <footer className="footer grid grid-cols-2 md:footer-horizontal gap-6 bg-neutral text-neutral-content md:grid-cols-4 p-10">
                <div>
                    <h6 className="footer-title">CS — Ticket System</h6>
                    <p>A CS Ticket System is a software tool that helps manage customer issues, requests, and inquiries.
                        The system allows support teams to track, update, and resolve tickets efficiently,
                        ensuring better communication, faster response times, and improved customer satisfaction.</p>
                </div>
                <div>
                    <h6 className="footer-title">Company</h6>
                    <a className="link link-hover">About us</a>
                    <a className="link link-hover">Our Mission</a>
                    <a className="link link-hover">Contact</a>
                </div>
                <div>
                    <h6 className="footer-title">Services</h6>
                    <a className="link link-hover">Products & Services</a>
                    <a className="link link-hover">Customer Stories</a>
                    <a className="link link-hover">Download Apps</a>
                </div>
                <div>
                    <h6 className="footer-title">Information</h6>
                    <a className="link link-hover">Privacy Policy</a>
                    <a className="link link-hover">Terms & Conditions</a>
                    <a className="link link-hover">Join Us</a>
                </div>
                <div>
                    <h6 className="footer-title">Social Links</h6>
                    <a className="link link-hover flex"><img className='mr-4' src={x} alt="" /> @CS — Ticket System</a>
                    <a className="link link-hover flex"> <img className='mr-4' src={link} alt="" />@CS — Ticket System</a>
                    <a className="link link-hover flex"><img className='mr-4' src={facebook} alt="" /> @CS — Ticket System</a>
                    <a className="link link-hover flex"> <img className='mr-4' src={mail} alt="" />support@cst.com</a>
                </div>
            </footer>
            <footer className="footer md:footer-horizontal footer-center bg-black text-base-content p-4">
                <aside>
                    <p>Copyright © {new Date().getFullYear()} - All right reserved by ACME Industries Ltd</p>
                </aside>
            </footer>
        </div>
    );
};

export default Footer;