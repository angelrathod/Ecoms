import React from "react";

function About() {
    return (
        <section className="text-gray-600 body-font">
            <div className="container mx-auto px-5 py-24">

                {/* Hero Text Block */}
                <div className="text-center mb-20">
                    <h1 className="text-3xl font-bold text-gray-900 mb-4">
                        Smart Choice Mobiles
                    </h1>
                    <p className="lg:w-2/3 mx-auto leading-relaxed text-base">
                        Your trusted destination for the latest smartphones, best prices,
                        and 100% genuine products.
                    </p>
                </div>

                {/* Info Blocks */}
                <div className="flex flex-wrap -m-4 text-center">

                    {/* Who We Are */}
                    <div className="p-4 md:w-1/3">
                        <div className="border-2 border-gray-200 px-8 py-10 rounded-lg">
                            <h2 className="text-lg text-gray-900 font-medium title-font mb-2">
                                Who We Are
                            </h2>
                            <p className="leading-relaxed text-base">
                                We are a customer-focused mobile store offering top brands with
                                honest pricing and reliable service.
                            </p>
                        </div>
                    </div>

                    {/* Why Choose Us */}
                    <div className="p-4 md:w-1/3">
                        <div className="border-2 border-gray-200 px-8 py-10 rounded-lg">
                            <h2 className="text-lg text-gray-900 font-medium title-font mb-2">
                                Why Choose Us
                            </h2>
                            <ul className="text-left text-sm leading-relaxed">
                                <li>✔ 100% Genuine Products</li>
                                <li>✔ Best Market Price</li>
                                <li>✔ Latest Models</li>
                                <li>✔ Friendly Support</li>
                            </ul>
                        </div>
                    </div>

                    {/* Our Mission */}
                    <div className="p-4 md:w-1/3">
                        <div className="border-2 border-gray-200 px-8 py-10 rounded-lg">
                            <h2 className="text-lg text-gray-900 font-medium title-font mb-2">
                                Our Mission
                            </h2>
                            <p className="leading-relaxed text-base">
                                To make technology affordable and accessible while building
                                long-term trust with our customers.
                            </p>
                        </div>
                    </div>

                </div>

            </div>
        </section>
    );
}

export default About;
