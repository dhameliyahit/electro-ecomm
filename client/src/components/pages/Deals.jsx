import React from "react";
import Layout from "../layout/Layout";

const Deals = () => {
    const deals = [
        { id: 1, title: "Nike Air Max", oldPrice: "$150", newPrice: "$120", discount: "20%" },
        { id: 2, title: "Adidas Hoodie", oldPrice: "$90", newPrice: "$70", discount: "22%" },
        { id: 3, title: "Apple Watch", oldPrice: "$400", newPrice: "$350", discount: "12%" },
        { id: 4, title: "Puma Sneakers", oldPrice: "$110", newPrice: "$85", discount: "23%" },
        { id: 5, title: "Sony Headphones", oldPrice: "$200", newPrice: "$150", discount: "25%" },
        { id: 6, title: "Smart T-Shirt", oldPrice: "$40", newPrice: "$25", discount: "38%" },
    ];

    return (
        <Layout>
            <div className="min-h-screen bg-base-200 text-base-content p-6" data-theme="dark">
                <h1 className="text-3xl font-bold mb-6 text-center">🔥 Hot Deals</h1>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {deals.map((deal) => (
                        <div
                            key={deal.id}
                            className="card bg-base-100 shadow-xl hover:shadow-2xl transition"
                        >
                            <figure className="px-4 pt-4">
                                <div className="bg-gray-700 h-40 w-full rounded-lg flex items-center justify-center text-white">
                                    Image
                                </div>
                            </figure>
                            <div className="card-body">
                                <h2 className="card-title">{deal.title}</h2>
                                <p className="text-sm text-gray-400 line-through">{deal.oldPrice}</p>
                                <p className="text-lg font-bold">{deal.newPrice}</p>
                                <span className="badge badge-error">{deal.discount} OFF</span>
                                <div className="card-actions justify-end mt-2">
                                    <button className="btn btn-primary">Grab Deal</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </Layout>
    );
};

export default Deals;
