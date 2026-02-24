import React from "react";
import "./Hero.css";

function Hero() {
    return (
        <section className="hero-section">
            <div className="container">

                <div className="hero-text">
                    <h1 className="hero-title">
                        Welcome To Smart Choice Mobile
                    </h1>

                    <p className="hero-description">
                        Experience smart technology at your fingertips. Our mobiles are crafted
                        with advanced features, sleek design, and powerful performance to make
                        every moment seamless. Stay connected, capture memories, and enjoy speed
                        like never before.
                    </p>

                    <button className="hero-btn">
                        Explore Now
                    </button>
                </div>

                <div className="hero-image-container">
                    <img
                        className="hero-image"
                        alt="hero"
                        src="https://i.pinimg.com/1200x/0b/70/d3/0b70d3068c730905fd9811f4dfb6efe4.jpg"
                    />
                </div>

            </div>
        </section>
    );
}

export default Hero;