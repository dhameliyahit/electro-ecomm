
import React from "react";
import Layout from "../layout/Layout";

const Contact = () => {
    return (
        <Layout>
            <div className="min-h-screen bg-base-200 text-base-content p-8" data-theme="dark">
                <div className="max-w-3xl mx-auto">
                    <h1 className="text-4xl font-bold mb-6 text-center">Contact Us</h1>
                    <p className="text-center mb-8">
                        Have questions or need help? Feel free to reach out to us anytime.
                    </p>

                    <div className="card bg-base-100 shadow-xl p-6">
                        <form className="grid grid-cols-1 gap-4">
                            <input
                                type="text"
                                placeholder="Your Name"
                                className="input input-bordered w-full"
                            />
                            <input
                                type="email"
                                placeholder="Your Email"
                                className="input input-bordered w-full"
                            />
                            <textarea
                                placeholder="Your Message"
                                className="textarea textarea-bordered w-full"
                                rows="4"
                            ></textarea>
                            <button className="btn btn-primary w-full">Send Message</button>
                        </form>
                    </div>

                    <div className="text-center mt-8">
                        <p className="text-lg">
                            📍 123 Business Street, Surat, India
                        </p>
                        <p>📞 +91 98765 43210</p>
                        <p>✉️ support@ourstore.com</p>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default Contact;
