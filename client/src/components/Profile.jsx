// src/components/Profile.jsx
import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext.jsx";
import Layout from "./layout/Layout.jsx";
import { useNavigate } from "react-router-dom";

const BASE_URL = import.meta.env.VITE_BASE_URL || "http://localhost:5000";

const Profile = () => {
    const { token, setToken, setUser } = useContext(AuthContext);
    const [profileData, setProfileData] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                if (!token) {
                    setLoading(false);
                    return;
                }

                const { data } = await axios.get(`${BASE_URL}/api/users/profile`, {
                    headers: { Authorization: `Bearer ${token}` },
                });

                console.log("API response:", data);

                // Adjust this according to your API response shape
                // Example: data = { success: true, user: { ... } }
                setProfileData(data.user || data);
            } catch (err) {
                console.error("Error fetching profile:", err);
                if (err.response && err.response.status === 401) {
                    handleLogout();
                }
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, [token]);

    const handleLogout = () => {
        setToken("");
        setUser(null);
        localStorage.removeItem("token");
        navigate("/login");
    };

    if (loading) {
        return (
            <Layout>
                <div className="flex justify-center items-center h-[70vh]">
                    <span className="loading loading-spinner loading-lg text-primary"></span>
                </div>
            </Layout>
        );
    }

    if (!token || !profileData) {
        return (
            <Layout>
                <div className="flex justify-center items-center py-10">
                    <div className="card w-full max-w-md bg-base-100 shadow-xl border border-base-300">
                        <div className="card-body text-center">
                            <h2 className="card-title justify-center">You are not logged in</h2>
                            <button
                                onClick={() => navigate("/login")}
                                className="btn btn-primary mt-4"
                            >
                                Login
                            </button>
                        </div>
                    </div>
                </div>
            </Layout>
        );
    }

    return (
        <Layout>
            <div className="flex justify-center items-center py-10">
                <div className="card w-full max-w-md bg-base-100 shadow-xl border border-base-300">
                    <div className="card-body">
                        <h2 className="text-2xl font-bold text-center mb-6">My Profile</h2>

                        <div className="space-y-3 text-sm">
                            <div className="flex justify-between border-b pb-2">
                                <span className="font-semibold">Name:</span>
                                <span>{profileData?.name || "-"}</span>
                            </div>
                            <div className="flex justify-between border-b pb-2">
                                <span className="font-semibold">Email:</span>
                                <span>{profileData?.email || "-"}</span>
                            </div>
                            <div className="flex justify-between border-b pb-2">
                                <span className="font-semibold">Phone:</span>
                                <span>{profileData?.phone || "-"}</span>
                            </div>
                            <div className="flex justify-between border-b pb-2">
                                <span className="font-semibold">Address:</span>
                                <span>{profileData?.address || "-"}</span>
                            </div>
                            <div className="flex justify-between border-b pb-2">
                                <span className="font-semibold">Role:</span>
                                <span className="badge badge-outline">
                                    {profileData?.role || "-"}
                                </span>
                            </div>
                        </div>

                        <div className="mt-6 flex flex-col items-center space-y-3">
                            {profileData?.role === "admin" && (
                                <>
                                    <p className="text-sm text-gray-500">
                                        You have administrator access
                                    </p>
                                    <button
                                        onClick={() => navigate("/admin")}
                                        className="btn btn-error w-full"
                                    >
                                        Go to Admin Panel
                                    </button>
                                </>
                            )}
                            <button
                                onClick={handleLogout}
                                className="btn btn-outline w-full"
                            >
                                Logout
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default Profile;
