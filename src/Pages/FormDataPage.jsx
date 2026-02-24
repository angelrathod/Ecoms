import React from "react";
import { useLocation } from "react-router-dom";

function FormDataPage() {

    const location = useLocation();
    const data = location.state;

    return (
        <div className="container mx-auto p-10">

            <h1 className="text-2xl font-bold mb-6">
                Customer Submitted Details
            </h1>

            {data ? (
                <div className="border rounded p-6 bg-green-50">
                    <p><strong>Name:</strong> {data.name}</p>
                    <p><strong>Email:</strong> {data.email}</p>
                    <p><strong>Message:</strong> {data.message}</p>
                </div>
            ) : (
                <p>No Data Found</p>
            )}

        </div>
    );
}

export default FormDataPage;
