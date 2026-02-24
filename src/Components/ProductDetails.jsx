import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../Context/CartContext";



function ProductDetails() {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const { addToCart } = useContext(CartContext);



    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await axios.get(`http://localhost:3000/${id}`);
                setProduct(res.data);
            } catch (err) {
                console.error(err);
                setProduct(false);
            }
        };
        fetchProduct();
    }, [id]);

    if (product === null)
        return <h2 className="text-center mt-20">Loading...</h2>;

    if (product === false)
        return <h2 className="text-center mt-20">Product not found</h2>;

    return (
        <section className="text-gray-600 body-font overflow-hidden">
            <div className="container px-5 py-24 mx-auto">
                <div className="lg:w-4/5 mx-auto flex flex-wrap">

                    <img
                        src={product.image}
                        alt={product.name}
                        className="lg:w-1/2 w-full lg:h-150 h-50 object-cover object-center rounded"
                    />

                    <div className="lg:w-1/2 w-full lg:pl-10 lg:py-6 mt-6 lg:mt-0">
                        <h2 className="text-sm title-font text-gray-500 tracking-widest">
                            {product.category}
                        </h2>

                        <h1 className="text-gray-900 text-3xl title-font font-medium mb-1">
                            {product.name}
                        </h1>

                        <p className="leading-relaxed mb-6">
                            {product.description || "hello"}
                        </p>

                        <div className="flex items-center">
                            <span className="title-font font-medium text-2xl text-gray-900">
                                ${product.price}
                            </span>



                            <button
                                onClick={() => addToCart(product)}
                                className="flex ml-auto text-white bg-indigo-500 border-0 py-2 px-6 hover:bg-indigo-600 rounded"
                            >
                                Add to Cart
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}

export default ProductDetails;
