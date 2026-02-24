import React, { useContext } from "react";
import { CartContext } from "../Context/CartContext";
import Navbar from "../Components/Navbar";
import { useNavigate } from "react-router-dom";


function Cart() {
    const { cart, removeFromCart } = useContext(CartContext);

    const navigate = useNavigate();


    return (
        <>



            {cart.length === 0 ? (
                <div className="text-center mt-20">
                    <h2 className="text-xl mb-4">Your cart is empty 🛒</h2>
                </div>
            ) : (
                <section className="text-gray-600 body-font">
                    <div className="container px-5 py-24 mx-auto">
                        <h1 className="text-2xl font-bold mb-8 text-center">
                            Your Cart
                        </h1>

                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                            {cart.map((item, index) => (
                                <div
                                    key={index}
                                    className="border rounded-lg overflow-hidden shadow"
                                >
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-full h-48 object-cover"
                                    />

                                    <div className="p-4">
                                        <h2 className="font-semibold text-lg">
                                            {item.name}
                                        </h2>

                                        <p className="text-gray-500 text-sm">
                                            {item.category}
                                        </p>

                                        <div className="font-bold text-lg">
                                            ₹ {item.price}
                                        </div>
                                        <button
                                            onClick={() => navigate("/payment")}
                                            className="w-full mt-3 bg-green-500 text-white py-2 rounded"
                                        >
                                            Buy Now
                                        </button>

                                        <button
                                            onClick={() => removeFromCart(index)}
                                            className="w-full mt-2 bg-red-500 text-white py-2 rounded"
                                        >
                                            Remove
                                        </button>

                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </>
    );
}

export default Cart;
