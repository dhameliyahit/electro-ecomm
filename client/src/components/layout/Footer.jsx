import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
    return (
        <footer className="bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200 mt-10">
            <div className="container mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
                {/* Brand & Description */}
                <div>
                    <h2 className="text-2xl font-bold text-primary dark:text-white mb-4">ElectroShop</h2>
                    <p className="text-gray-600 dark:text-gray-400">
                        Your one-stop shop for all electronics! Quality products, amazing deals, and fast delivery.
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
                    <ul className="space-y-2">
                        {["Home", "Products", "Deals", "About", "Contact"].map((link) => (
                            <li key={link}>
                                <Link
                                    to={`/${link.toLowerCase()}`}
                                    className="hover:text-primary transition-colors duration-300"
                                >
                                    {link}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Customer Service */}
                <div>
                    <h3 className="text-xl font-semibold mb-4">Customer Service</h3>
                    <ul className="space-y-2">
                        <li>
                            <Link to="/faq" className="hover:text-primary transition-colors duration-300">FAQ</Link>
                        </li>
                        <li>
                            <Link to="/shipping" className="hover:text-primary transition-colors duration-300">Shipping & Returns</Link>
                        </li>
                        <li>
                            <Link to="/support" className="hover:text-primary transition-colors duration-300">Support</Link>
                        </li>
                        <li>
                            <Link to="/privacy" className="hover:text-primary transition-colors duration-300">Privacy Policy</Link>
                        </li>
                    </ul>
                </div>

                {/* Newsletter & Social */}
                <div>
                    <h3 className="text-xl font-semibold mb-4">Subscribe & Follow</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                        Subscribe to our newsletter for latest updates and deals.
                    </p>
                    <div className="flex">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="px-4 py-2 w-full rounded-l-md border border-gray-300 dark:border-gray-700 focus:outline-none"
                        />
                        <button className="bg-primary text-white px-4 py-2 rounded-r-md hover:bg-primary-focus transition-colors duration-300">
                            Subscribe
                        </button>
                    </div>
                    <div className="flex space-x-4 mt-6">
                        <a href="#" className="hover:text-primary transition-colors duration-300">
                            <FaFacebookF size={20} />
                        </a>
                        <a href="#" className="hover:text-primary transition-colors duration-300">
                            <FaTwitter size={20} />
                        </a>
                        <a href="#" className="hover:text-primary transition-colors duration-300">
                            <FaInstagram size={20} />
                        </a>
                        <a href="#" className="hover:text-primary transition-colors duration-300">
                            <FaLinkedinIn size={20} />
                        </a>
                    </div>
                </div>
            </div>

            {/* Bottom copyright */}
            <div className="bg-gray-200 dark:bg-gray-800 text-center py-4 mt-6 text-gray-600 dark:text-gray-400 text-sm">
                &copy; {new Date().getFullYear()} ElectroShop. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
