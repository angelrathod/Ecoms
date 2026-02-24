import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";



function Mainpage() {

    const [products, setProducts] = useState([]);
    useEffect(() => {
        axios
            .get("http://localhost:3000/")
            .then((response) => {
                setProducts(response.data);
            })
            .catch((error) => {
                console.log(`The Error = ${error}`);
            });
    }, []);

    return (
        <section className="text-gray-600 body-font">
            <div className="container px-5 py-24 mx-auto">
                <div className="flex flex-wrap -m-4">

                    {products.map((product) => (
                        <div
                            key={product.id}
                            className="lg:w-1/4 md:w-1/2 p-4 w-full"
                            data-aos="zoom-in"
                        >
                            <Link
                                to={`/product/${product.id}`}
                                className="block relative h-120 rounded overflow-hidden"
                            >
                                <img
                                    alt={product.name}
                                    className="object-cover object-center w-full h-full block"
                                    src={product.image}
                                />
                            </Link>



                            <div className="mt-4">
                                <h3 className="text-gray-500 text-xs tracking-widest title-font mb-2">
                                    {product.category}
                                </h3>
                                <h2 className="text-gray-900 title-font text-lg font-medium">
                                    {product.name}
                                </h2>


                            </div>
                        </div>
                    ))}

                </div>
            </div>
        </section>
    );
}

export default Mainpage;
