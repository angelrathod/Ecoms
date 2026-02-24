import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import "./Payment.css";

function Payment() {

    const location = useLocation();
    const product = location.state;

    const [showQR, setShowQR] = useState(false);

    return (
        <div className="payment-container">

            <h1 className="payment-title">
                Payment Page 💳
            </h1>

            <p className="payment-subtitle">
                Complete your payment securely.
            </p>

            {!showQR ? (
                <button
                    onClick={() => setShowQR(true)}
                    className="pay-btn"
                >
                    Proceed to Pay
                </button>
            ) : (
                <div className="qr-card">

                    <h2 className="amount">
                        Pay ₹ {product?.price}
                    </h2>

                    <h3 className="qr-title">
                        Scan QR Code
                    </h3>

                    <img
                        src="/phonepayQR.jpg"
                        alt="QR"
                        className="qr-image"
                    />

                    <p className="receiver-name">
                        Jyoti
                    </p>

                    <p className="upi-text">
                        Scan using PhonePe / GPay / Any UPI App
                    </p>

                </div>
            )}

        </div>
    );
}

export default Payment;