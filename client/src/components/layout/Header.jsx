import React, { useContext } from "react";
import { FaShoppingCart, FaUser, FaBars } from "react-icons/fa";
import { Link } from "react-router-dom";
import { CartContext } from "../../context/CartContext";

const Header = () => {
  const { cartCount } = useContext(CartContext);

  return (
    <header className="bg-white dark:bg-gray-900 shadow-lg sticky top-0 z-50 transition-all duration-300">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        {/* Left: Brand */}
        <div className="text-3xl font-extrabold text-primary dark:text-white">
          <Link to="/">ElectroShop</Link>
        </div>

        {/* Center: Navigation Links (Desktop) */}
        <nav className="hidden md:flex space-x-8 font-medium text-gray-700 dark:text-gray-200">
          {["Home", "Products", "Deals", "About", "Contact", "MyOrder"].map((link) => (
            <Link
              key={link}
              to={link === "Home" ? "/" : `/${link.toLowerCase()}`}
              className="relative group hover:text-primary transition-colors duration-300"
            >
              {link}
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-primary dark:bg-primary transition-all duration-300 group-hover:w-full"></span>
            </Link>
          ))}
        </nav>

        {/* Right: Cart + Profile + Mobile Menu */}
        <div className="flex items-center space-x-6">
          {/* Cart */}
          <Link
            to="/cart"
            className="relative text-gray-700 dark:text-gray-200 hover:text-primary transition-colors duration-300"
          >
            <FaShoppingCart size={24} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Profile */}
          <Link
            to="/profile"
            className="text-gray-700 dark:text-gray-200 hover:text-primary transition-colors duration-300"
          >
            <FaUser size={24} />
          </Link>

          {/* Mobile Menu Icon */}
          <button className="md:hidden text-gray-700 dark:text-gray-200 hover:text-primary transition-colors duration-300">
            <FaBars size={24} />
          </button>
        </div>
      </div>

      {/* Mobile Navigation Placeholder */}
      {/* You can implement a slide-down menu here */}
    </header>
  );
};

export default Header;
