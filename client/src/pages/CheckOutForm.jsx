import React, { useState } from "react";
import { useSelector } from "react-redux";

const CheckoutForm = () => {
    const items = useSelector((state) => state.addtoCart.cart);

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [address, setAddress] = useState("");

    const handlePay = async () => {
    try {
        const response = await fetch("http://localhost:8000/payment/pay", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name,
                email,
                address,
                items
            })
        });

        const data = await response.json();  
        const redirectUrl = data.url;

        if (redirectUrl && redirectUrl.startsWith("http")) {
            window.location.href = redirectUrl;
        } else {
            console.error("No approval URL returned", data);
        }

    } catch (err) {
        console.error("Payment failed:", err);
    }
};

    return (
        <>
        <div className="max-w-md mx-auto p-4 border rounded-lg shadow space-y-4">
            <h2 className="text-xl font-semibold mb-2">Pay with PayPal</h2>

            <input
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="p-2 border rounded-md w-full"
            />
            <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="p-2 border rounded-md w-full"
            />
            <input
                type="text"
                placeholder="Address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
                className="p-2 border rounded-md w-full"
            />

            <button
                onClick={handlePay}
                className="bg-yellow-500 text-black w-full py-2 rounded-md hover:bg-yellow-600 transition"
            >
                Proceed with PayPal
            </button>
        </div>
        </>
    );
};

export default CheckoutForm;