import React, { useEffect, useRef, useState } from 'react'
import { Link } from "react-router-dom";
import Layout from '../layout/Layout';
import heroImage from "/assets/hero-electronics.jpg";
import { FaTruck, FaShieldAlt, FaUndo, FaTag, FaShippingFast, FaBolt, FaFire, FaHeadset, FaStar, FaMobileAlt, FaChevronRight, FaLaptop, FaHeadphones, FaCamera, FaTv, FaGamepad } from "react-icons/fa";
import { FaApple, FaMicrosoft, FaGoogle, FaAndroid } from "react-icons/fa";
import { SiSony } from "react-icons/si";

const HomePage = () => {
    return (
        <>
            <Layout>
                <HeroSection />
                <Marquee />
                <CategoriesSection />
                <FeaturedProducts />
                <FlashDeals />
                <WhyChooseUs />
            </Layout>
        </>
    )
}

const HeroSection = () => {
    return (
        <section className="relative bg-gradient-to-r from-gray-100 via-white to-gray-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 overflow-hidden h-[80vh] flex items-center">

            <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                {/* Left: Text & CTA */}
                <div className="space-y-6">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white leading-tight">
                        Upgrade Your <span className="text-primary">Electronics</span> Today
                    </h1>
                    <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300">
                        Discover the latest gadgets, electronics, and accessories at unbeatable prices. Quality products, fast shipping, and amazing deals await!
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-wrap gap-4 mt-6">
                        <Link
                            to="/products"
                            className="px-6 py-3 bg-primary text-white font-semibold rounded-lg shadow-lg hover:bg-primary-focus transition-all duration-300 transform hover:-translate-y-1"
                        >
                            Shop Now
                        </Link>
                        <Link
                            to="/deals"
                            className="px-6 py-3 border border-primary text-primary font-semibold rounded-lg hover:bg-primary hover:text-white transition-all duration-300 transform hover:-translate-y-1"
                        >
                            Today's Deals
                        </Link>
                    </div>

                    {/* Hero Stats */}
                    <div className="flex flex-wrap gap-4 mt-8">
                        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-md flex items-center gap-3">
                            <FaStar className="text-primary text-xl" />
                            <div>
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white">1000+</h3>
                                <p className="text-gray-600 dark:text-gray-400 text-sm">Products</p>
                            </div>
                        </div>
                        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-md flex items-center gap-3">
                            <FaHeadset className="text-primary text-xl" />
                            <div>
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white">500+</h3>
                                <p className="text-gray-600 dark:text-gray-400 text-sm">Happy Customers</p>
                            </div>
                        </div>
                        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-md flex items-center gap-3">
                            <FaShippingFast className="text-primary text-xl" />
                            <div>
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white">24/7</h3>
                                <p className="text-gray-600 dark:text-gray-400 text-sm">Support</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right: Hero Image */}
                <div className="flex justify-center md:justify-end relative">
                    <img
                        src={heroImage}
                        alt="Electronics Hero"
                        className="w-full max-w-md rounded-2xl shadow-2xl object-cover hover:scale-105 transform transition-transform duration-500"
                        style={{ height: "450px" }}
                    />
                </div>
            </div>
        </section>
    );
};

const Marquee = ({ direction = "left", speed = 1 }) => {
    const marqueeRef = useRef(null);

    useEffect(() => {
        const marquee = marqueeRef.current;
        let animationFrameId;
        let scrollPosition = 0;

        const scroll = () => {
            if (direction === "left") {
                scrollPosition += speed;
                if (scrollPosition >= marquee.scrollWidth / 2) {
                    scrollPosition = 0;
                }
            } else {
                scrollPosition -= speed;
                if (scrollPosition <= 0) {
                    scrollPosition = marquee.scrollWidth / 2;
                }
            }
            marquee.scrollLeft = scrollPosition;
            animationFrameId = requestAnimationFrame(scroll);
        };

        animationFrameId = requestAnimationFrame(scroll);

        const handleMouseEnter = () => {
            cancelAnimationFrame(animationFrameId);
        };

        const handleMouseLeave = () => {
            animationFrameId = requestAnimationFrame(scroll);
        };

        marquee.addEventListener("mouseenter", handleMouseEnter);
        marquee.addEventListener("mouseleave", handleMouseLeave);

        return () => {
            cancelAnimationFrame(animationFrameId);
            marquee.removeEventListener("mouseenter", handleMouseEnter);
            marquee.removeEventListener("mouseleave", handleMouseLeave);
        };
    }, [direction, speed]);

    const brands = [
        { Icon: FaApple, name: "Apple" },
        { Icon: FaMicrosoft, name: "Microsoft" },
        { Icon: FaGoogle, name: "Google" },
        { Icon: SiSony, name: "Sony" },
        { Icon: FaAndroid, name: "Android" }
    ];

    return (
        <div className="w-full py-12 bg-gradient-to-r from-gray-50 via-white to-gray-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
            <div className="max-w-7xl mx-auto px-4">
                <h2 className="text-4xl underline underline-offset- decoration-wavy font-bold text-center mb-8 text-gray-800 dark:text-gray-100">
                    Trusted by Leading Brands
                </h2>
                <div className="relative overflow-hidden rounded-lg border border-gray-200 dark:border-gray-700 shadow-lg bg-white dark:bg-gray-800">
                    <div
                        ref={marqueeRef}
                        className="flex gap-20 overflow-x-hidden py-8"
                        style={{ scrollBehavior: 'auto' }}
                    >
                        {brands.concat(brands).concat(brands).map((brand, idx) => {
                            const Icon = brand.Icon;
                            return (
                                <div
                                    key={idx}
                                    className="flex flex-col items-center justify-center gap-3 min-w-[120px] cursor-pointer group"
                                >
                                    <div className="p-4 rounded-full bg-gray-100 dark:bg-gray-700 group-hover:bg-blue-50 dark:group-hover:bg-blue-900 transition-all duration-300 transform group-hover:scale-110">
                                        <Icon
                                            size={48}
                                            className="text-gray-700 dark:text-gray-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300"
                                        />
                                    </div>
                                    <span className="text-sm font-medium text-gray-600 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-gray-100 transition-colors duration-300">
                                        {brand.name}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
};


const CategoriesSection = () => {
    const categories = [
        { Icon: FaMobileAlt, name: "Smartphones", count: "500+ Products", color: "bg-blue-500" },
        { Icon: FaLaptop, name: "Laptops", count: "300+ Products", color: "bg-purple-500" },
        { Icon: FaHeadphones, name: "Audio", count: "250+ Products", color: "bg-pink-500" },
        { Icon: FaCamera, name: "Cameras", count: "150+ Products", color: "bg-red-500" },
        { Icon: FaTv, name: "TVs", count: "200+ Products", color: "bg-indigo-500" },
        { Icon: FaGamepad, name: "Gaming", count: "400+ Products", color: "bg-green-500" },
    ];

    return (
        <div className="py-16 bg-base-100 dark:bg-gray-900">
            <div className="max-w-7xl mx-auto px-4">
                <h2 className="text-3xl font-bold text-center mb-4 text-base-content dark:text-white">
                    Shop by Category
                </h2>
                <p className="text-center text-gray-600 dark:text-gray-300 mb-12">
                    Browse our wide range of electronics
                </p>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                    {categories.map((category, idx) => {
                        const Icon = category.Icon;
                        return (
                            <div key={idx} className="group cursor-pointer">
                                <div className="bg-base-200 dark:bg-gray-800 rounded-2xl p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                                    <div
                                        className={`${category.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}
                                    >
                                        <Icon size={32} className="text-white" />
                                    </div>
                                    <h3 className="text-center font-semibold text-base-content dark:text-white mb-1">
                                        {category.name}
                                    </h3>
                                    <p className="text-center text-sm text-gray-500 dark:text-gray-300">
                                        {category.count}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};


const FeaturedProducts = () => {
    const products = [
        { name: "iPhone 15 Pro Max", price: "1,19,900", rating: 4.8, image: "📱", badge: "New" },
        { name: "MacBook Air M2", price: "1,09,900", rating: 4.9, image: "💻", badge: "Hot" },
        { name: "AirPods Pro 2", price: "24,900", rating: 4.7, image: "🎧", badge: "Sale" },
        { name: "iPad Pro 12.9", price: "1,09,900", rating: 4.8, image: "📱", badge: "New" },
    ];

    return (
        <div className="py-16 bg-base-100 dark:bg-gray-900">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex justify-between items-center mb-12">
                    <div>
                        <h2 className="text-3xl font-bold text-base-content dark:text-white mb-2">
                            Featured Products
                        </h2>
                        <p className="text-gray-600 dark:text-gray-300">Handpicked products just for you</p>
                    </div>
                    <button className="text-blue-600 font-semibold hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 flex items-center gap-2">
                        View All <FaChevronRight />
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {products.map((product, idx) => (
                        <div
                            key={idx}
                            className="bg-base-200 dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer"
                        >
                            <div className="relative bg-gray-100 dark:bg-gray-700 h-64 flex items-center justify-center">
                                <span className="text-8xl group-hover:scale-110 transition-transform duration-300">
                                    {product.image}
                                </span>
                                <span
                                    className={`absolute top-4 right-4 px-3 py-1 rounded-full text-sm font-semibold ${product.badge === "New"
                                        ? "bg-blue-500 text-white"
                                        : product.badge === "Hot"
                                            ? "bg-red-500 text-white"
                                            : "bg-green-500 text-white"
                                        }`}
                                >
                                    {product.badge}
                                </span>
                            </div>
                            <div className="p-4">
                                <h3 className="font-semibold text-base-content dark:text-white mb-2">{product.name}</h3>
                                <div className="flex items-center gap-2 mb-3">
                                    <div className="flex">
                                        {[...Array(5)].map((_, i) => (
                                            <FaStar
                                                key={i}
                                                className={i < Math.floor(product.rating) ? "text-yellow-400" : "text-gray-300 dark:text-gray-500"}
                                                size={14}
                                            />
                                        ))}
                                    </div>
                                    <span className="text-sm text-gray-600 dark:text-gray-300">({product.rating})</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-2xl font-bold text-base-content dark:text-white">
                                        ₹{product.price}
                                    </span>
                                    <button className="bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-400 transition-colors">
                                        Add to Cart
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

const FlashDeals = () => {
    const [timeLeft, setTimeLeft] = useState({ hours: 12, minutes: 34, seconds: 56 });

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(prev => {
                if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
                if (prev.minutes > 0) return { hours: prev.hours, minutes: prev.minutes - 1, seconds: 59 };
                if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
                return prev;
            });
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const deals = [
        { name: "Samsung Galaxy S24", original: "89,900", price: "69,900", discount: "22%", image: "📱" },
        { name: "Sony WH-1000XM5", original: "39,900", price: "29,900", discount: "25%", image: "🎧" },
        { name: "Dell XPS 13", original: "1,29,900", price: "99,900", discount: "23%", image: "💻" }
    ];

    return (
        <div className="py-16 bg-base-100 dark:bg-gray-900">
            <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-8">
                    <div className="flex items-center justify-center gap-3 mb-4">
                        <FaBolt className="text-yellow-400 text-4xl" />
                        <h2 className="text-4xl font-bold text-base-content dark:text-white">Flash Deals</h2>
                        <FaFire className="text-yellow-400 text-4xl" />
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 text-lg mb-6">Hurry up! Limited time offers</p>

                    <div className="flex justify-center gap-4 mb-8">
                        {Object.entries(timeLeft).map(([unit, value]) => (
                            <div key={unit} className="bg-base-200 dark:bg-gray-800 rounded-lg p-4 min-w-[80px]">
                                <div className="text-3xl font-bold text-base-content dark:text-white">
                                    {String(value).padStart(2, '0')}
                                </div>
                                <div className="text-sm text-gray-500 dark:text-gray-300 uppercase">{unit}</div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {deals.map((deal, idx) => (
                        <div
                            key={idx}
                            className="bg-base-200 dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
                        >
                            <div className="bg-gray-100 dark:bg-gray-700 h-48 flex items-center justify-center relative">
                                <span className="text-7xl">{deal.image}</span>
                                <span className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full font-bold">
                                    -{deal.discount}
                                </span>
                            </div>
                            <div className="p-4">
                                <h3 className="font-semibold text-base-content dark:text-white mb-3">{deal.name}</h3>
                                <div className="flex items-center gap-3 mb-4">
                                    <span className="text-gray-400 dark:text-gray-500 line-through">₹{deal.original}</span>
                                    <span className="text-2xl font-bold text-red-500">₹{deal.price}</span>
                                </div>
                                <button className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 rounded-full font-semibold hover:from-orange-600 hover:to-red-600 transition-all">
                                    Grab Deal Now
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

const WhyChooseUs = () => {
    const features = [
        {
            Icon: FaTruck,
            title: "Free Shipping",
            description: "On orders over ₹7,000",
            color: "text-blue-600",
            bg: "bg-blue-50 dark:bg-blue-900"
        },
        {
            Icon: FaShieldAlt,
            title: "Secure Payment",
            description: "100% protected payment",
            color: "text-green-600",
            bg: "bg-green-50 dark:bg-green-900"
        },
        {
            Icon: FaUndo,
            title: "Easy Returns",
            description: "30 days return policy",
            color: "text-purple-600",
            bg: "bg-purple-50 dark:bg-purple-900"
        },
        {
            Icon: FaTag,
            title: "Best Prices",
            description: "Guaranteed low prices",
            color: "text-orange-600",
            bg: "bg-orange-50 dark:bg-orange-900"
        }
    ];

    return (
        <div className="py-16 bg-base-100 dark:bg-gray-900">
            <div className="max-w-7xl mx-auto px-4">
                <h2 className="text-3xl font-bold text-center mb-12 text-base-content dark:text-white">
                    Why Choose Us
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {features.map((feature, idx) => {
                        const Icon = feature.Icon;
                        return (
                            <div
                                key={idx}
                                className="text-center p-6 rounded-2xl hover:shadow-lg transition-all duration-300 group cursor-pointer bg-base-200 dark:bg-gray-800"
                            >
                                <div className={`${feature.bg} w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                                    <Icon size={40} className={feature.color} />
                                </div>
                                <h3 className="text-xl font-semibold text-base-content dark:text-white mb-2">
                                    {feature.title}
                                </h3>
                                <p className="text-gray-600 dark:text-gray-300">
                                    {feature.description}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};


export default HomePage
