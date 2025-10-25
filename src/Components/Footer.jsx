// Footer.jsx
import React from 'react';
import { FaLinkedinIn, FaInstagram } from 'react-icons/fa';

// Assume you have your Verdict logo image in 'public' or 'src/assets'
// For example, if it's in src/assets/verdict-logo.png
import VerdictLogo from '../assets/logo4.png'; // <--- Adjust this path to your logo!

const quickLinks = [
    { name: 'About Us', href: '#' },
    { name: 'Our Team', href: '#' },
    { name: 'Areas of Practice', href: '#' },
    { name: 'Blog', href: '#' },
    { name: 'Careers', href: '#' },
];

const policies = [
    { name: 'Privacy Policy', href: '#' },
    { name: 'Terms of use', href: '#' },
    { name: 'Fraud Prevention', href: '#' },
];

const Footer = () => {
    return (
        <footer className="bg-gray-800 text-gray-400 font-sans">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8">
                
                {/* Main Content Grid (4 Columns) */}
                <div className="flex flex-col md:flex-row justify-between gap-8 md:gap-4 lg:gap-10">
                    
                    {/* Column 1: Firm Description (Wider Column) */}
                    <div className="w-full md:w-5/12 lg:w-3/12 pr-4">
                        <div className="flex items-center mb-5 text-white">
                            {/* Verdict Logo Implementation */}
                            {/* Replace src with the actual path to your logo image */}
                            <img src={VerdictLogo} alt="Verdict Law Firm Logo" className="h-10 w-auto mr-3" />
                            {/* If you prefer text alongside the image, or if the image includes text: */}
                            {/* <span className="text-2xl font-semibold">Verdict.</span> */}
                        </div>
                        <p className="text-sm leading-relaxed mb-4">
                            Verdict is a full-service law firm which provides effective, strategic and comprehensive legal solutions to its clients across all sectors through a multidimensional approach.
                        </p>
                    </div>
{/* 
                    Column 2: Quick Links
                    <div className="w-full sm:w-1/2 md:w-auto">
                        <h3 className="text-white font-bold text-lg mb-4">Quick Links</h3>
                        <ul className="space-y-2 text-sm">
                            {quickLinks.map((link) => (
                                <li key={link.name}>
                                    <a 
                                        href={link.href} 
                                        className="hover:text-red-600 transition duration-150 ease-in-out"
                                    >
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div> */}
{/* 
                    Column 3: Our Policies (With Watermark Effect) */} 
                    {/* <div className="w-full sm:w-1/2 md:w-auto relative overflow-hidden">
                        <h3 className="text-white font-bold text-lg mb-4 relative z-10">Our Policies</h3>
                        <ul className="space-y-2 text-sm relative z-10">
                            {policies.map((link) => (
                                <li key={link.name}>
                                    <a 
                                        href={link.href} 
                                        className="hover:text-red-600 transition duration-150 ease-in-out"
                                    >
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                        {/* Watermark/Stamp Placeholder (Achieved with a very transparent pseudo-element or text) */}
                        {/* <div 
                            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-9xl font-extrabold text-white/5 opacity-5 pointer-events-none"
                            style={{ transform: 'translate(-50%, -50%) rotate(-30deg)', whiteSpace: 'nowrap', fontSize: '6rem' }}
                        >
                            VERDICT LAW
                        </div>
                    </div> */}

                    {/* Column 4: Contact Us */}
                    <div className="w-full md:w-4/12 lg:w-3/12">
                        <h3 className="text-white font-bold text-lg mb-4">Contact Us</h3>
                        <span className="block text-xs uppercase tracking-wider mb-3">GET IN TOUCH</span>
                        <address className="not-italic text-sm mb-3 leading-relaxed">
                            <strong className="text-white font-medium">Address:</strong> Verdict Chambers, 123 Law Street, Near Court Chowk, Shivaji Nagar, Pune, Maharashtra 411005
                        </address>
                        <p className="text-sm mb-1">
                            <strong className="text-white font-medium">Phone:</strong> <a href="tel:+917350588885" className="hover:text-red-600">+91 73505-88885</a>
                        </p>
                        <p className="text-sm mb-4">
                            <strong className="text-white font-medium">Email:</strong> <a href="mailto:admin@verdictlaw.com" className="hover:text-red-600">admin@verdictlaw.com</a>
                        </p>
                        <div className="text-sm space-x-2">
                            <span>Head Office</span> | <span>Branch Office</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Bar: Copyright and Social Icons */}
            <div className="bg-gray-900 border-t border-gray-700">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
                    
                    {/* Copyright */}
                    <div className="mb-2 md:mb-0">
                        &copy; {new Date().getFullYear()} — Verdict 
                    </div>
                    
                    {/* Social Icons */}
                    <div className="flex space-x-4">
                        <a 
                            href="#" 
                            className="text-gray-500 hover:text-red-600 border border-gray-500 hover:border-red-600 p-2 transition duration-150 ease-in-out" 
                            aria-label="LinkedIn"
                        >
                            <FaLinkedinIn className="w-4 h-4" />
                        </a>
                        <a 
                            href="#" 
                            className="text-gray-500 hover:text-red-600 border border-gray-500 hover:border-red-600 p-2 transition duration-150 ease-in-out" 
                            aria-label="Instagram"
                        >
                            <FaInstagram className="w-4 h-4" />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;