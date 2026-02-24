import React from 'react'
import { Link } from 'react-router-dom'
import { useContext } from "react";
import { CartContext } from "../Context/CartContext";




function Navbar({ title }) {
    const { cart } = useContext(CartContext);


    return (
        <>
            <header className="text-gray-600 body-font">
                <div className="container mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center">
                    <a className="flex title-font font-medium items-center text-gray-900 mb-4 md:mb-0">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="w-10 h-10 text-white p-2 bg-indigo-500 rounded-full" viewBox="0 0 24 24">
                            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
                        </svg>
                        <span className="ml-3 text-xl">Smart Choice {title}</span>
                    </a>
                    <nav className="md:ml-auto flex flex-wrap items-center text-base justify-center">
                        <Link to="/" className="mr-5 hover:text-gray-900">Home</Link>
                        <Link to="/about" className="mr-5 hover:text-gray-900">About</Link>
                        <Link to="/product" className="mr-5 hover:text-gray-900">Product</Link>
                        <Link to="/contact" className="mr-5 hover:text-gray-900">Contact Us</Link>
                        <Link to="/cart" className="mr-5 hover:text-gray-900">
                            {cart.length} Cart
                        </Link>




                    </nav>

                </div>
            </header>


        </>
    )
}

export default Navbar

