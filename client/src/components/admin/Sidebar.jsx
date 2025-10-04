// src/components/admin/Sidebar.jsx
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { FaTachometerAlt, FaUsers, FaBoxOpen, FaListAlt } from "react-icons/fa";
import { CiLogout } from "react-icons/ci";
import { GoChecklist } from "react-icons/go";

const Sidebar = () => {
    const location = useLocation();
    const activeClass = "bg-blue-500 text-white";

    const menuItems = [
        { name: "Dashboard", path: "/admin", icon: <FaTachometerAlt /> },
        { name: "Users", path: "/admin/users", icon: <FaUsers /> },
        { name: "Category", path: "/admin/category", icon: <FaListAlt /> },
        { name: "Products", path: "/admin/products", icon: <FaBoxOpen /> },
        { name: "Orders", path: "/admin/orders", icon: <GoChecklist /> },
        { name: "Logout", path: "/", icon: <CiLogout /> },
    ];

    return (
        <aside className="w-64 bg-base-100 border-r border-base-300 p-4 flex flex-col">
            <h2 className="text-xl font-bold mb-6">Admin Panel</h2>
            <nav className="flex flex-col gap-2">
                {menuItems.map((item) => (
                    <Link
                        key={item.path}
                        to={item.path}
                        className={`flex items-center gap-3 px-4 py-2 rounded hover:bg-blue-500 hover:text-white ${location.pathname === item.path ? activeClass : ""
                            }`}
                    >
                        <span className="text-lg">{item.icon}</span>
                        <span>{item.name}</span>
                    </Link>
                ))}
            </nav>
        </aside>
    );
};

export default Sidebar;
