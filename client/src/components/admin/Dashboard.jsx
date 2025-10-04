// src/components/admin/Dashboard.jsx
import React from "react";
import AdminLayout from "./AdminLayout";

const Dashboard = () => {
    return (
        <AdminLayout>
            <h1 className="text-3xl font-bold mb-4">Dashboard</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="card bg-base-100 shadow p-4">
                    <h2 className="text-xl font-semibold">Total Users</h2>
                    <p className="text-2xl font-bold mt-2">120</p>
                </div>
                <div className="card bg-base-100 shadow p-4">
                    <h2 className="text-xl font-semibold">Total Products</h2>
                    <p className="text-2xl font-bold mt-2">80</p>
                </div>
            </div>
        </AdminLayout>
    );
};

export default Dashboard;
