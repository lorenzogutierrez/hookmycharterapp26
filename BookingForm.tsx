'use client';

import { useState } from 'react';

export default function BookingForm({ charter }: { charter: { id: string; name: string; price: number } }) {
    const [date, setDate] = useState('');
    const [anglers, setAnglers] = useState(1);
    const [loading, setLoading] = useState(false);

    const totalPrice = charter.price * anglers;

    const handleCheckout = async () => {
        setLoading(true);
        const res = await fetch('/api/create-checkout-session', {
            method: 'POST',
            body: JSON.stringify({
                charterId: charter.id,
                charterName: charter.name,
                totalPrice,
            }),
        });

        const data = await res.json();
        if (data.url) {
            window.location.href = data.url;
        }
        setLoading(false);
    };

    return (
        <div className="space-y-4">
            <label className="block">
                <span>Date</span>
                <input
                    type="date"
                    className="w-full mt-1 border px-3 py-2 rounded"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                />
            </label>

            <label className="block">
                <span>Number of Anglers</span>
                <input
                    type="number"
                    className="w-full mt-1 border px-3 py-2 rounded"
                    min={1}
                    value={anglers}
                    onChange={(e) => setAnglers(Number(e.target.value))}
                />
            </label>

            <p className="font-bold">Total: ${totalPrice}</p>

            <button
                onClick={handleCheckout}
                disabled={loading || !date}
                className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
            >
                {loading ? 'Processing...' : 'Checkout'}
            </button>
        </div>
    );
}