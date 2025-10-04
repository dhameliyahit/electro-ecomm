import React from "react";
import Layout from "../layout/Layout";

const About = () => {
    return (
        <Layout>
            <div className="min-h-screen bg-base-200 text-base-content p-8" data-theme="dark">
                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="text-4xl font-bold mb-6">About Us</h1>
                    <p className="text-lg leading-relaxed mb-6">
                        Welcome to <span className="font-semibold">Our Store</span>, your number one source for the best products at the best prices.
                        We’re dedicated to giving you the very best deals, with a focus on quality, customer service, and reliability.
                    </p>
                    <p className="text-lg leading-relaxed mb-6">
                        Founded in 2025, Our Store has come a long way from its beginnings.
                        When we first started out, our passion for delivering value drove us to build this platform so that
                        we can offer you amazing products at unbeatable prices.
                    </p>
                    <p className="text-lg leading-relaxed">
                        We hope you enjoy our products as much as we enjoy offering them to you.
                        If you have any questions or comments, please don’t hesitate to contact us.
                    </p>
                </div>
            </div>
        </Layout>
    );
};

export default About;
