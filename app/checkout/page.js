'use client';

import { useState, useEffect } from 'react';
import { useCart } from '@/components/CartProvider';
import { useRouter } from 'next/navigation';

export default function CheckoutPage() {
    const { cart, cartTotal, clearCart } = useCart();
    const router = useRouter();

    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        wilaya: '',
        daira: '',
        specialRequests: ''
    });

    const [wilayas, setWilayas] = useState([]);
    const [dairas, setDairas] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        // Fetch wilayas
        fetch('/api/wilayas')
            .then(res => res.json())
            .then(data => setWilayas(data))
            .catch(err => console.error(err));
    }, []);

    useEffect(() => {
        // Update dairas when wilaya changes
        if (formData.wilaya) {
            const selectedWilaya = wilayas.find(w => w.name === formData.wilaya);
            setDairas(selectedWilaya ? selectedWilaya.dairas : []);
            setFormData(prev => ({ ...prev, daira: '' }));
        } else {
            setDairas([]);
        }
    }, [formData.wilaya, wilayas]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        const orderData = {
            customer: formData,
            items: cart.map(item => ({
                product: item.product._id,
                quantity: item.quantity,
                color: item.color?.name,
                priceAtTime: item.product.price + (item.color?.priceAdjustment || 0)
            })),
            totalAmount: cartTotal,
            paymentMethod: 'cash_on_delivery'
        };

        try {
            console.log("Submitting order:", orderData);
            const res = await fetch('/api/orders', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(orderData)
            });

            if (res.ok) {
                clearCart();
                alert('Order placed successfully! We will contact you soon.');
                router.push('/');
            } else {
                const err = await res.json();
                alert(`Order failed: ${err.error || 'Unknown error'}`);
            }
        } catch (error) {
            console.error(error);
            alert('Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    if (cart.length === 0) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center space-y-4">
                <h2 className="text-xl font-medium">Your cart is empty. Redirecting...</h2>
                <button onClick={() => router.push('/')} className="text-brand-red underline">Return Home</button>
            </div>
        );
    }

    return (
        <div className="bg-white min-h-screen py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
                <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="bg-gray-50 p-6 rounded-lg shadow-sm space-y-4 border border-gray-100">
                        <h2 className="text-xl font-semibold text-gray-800 border-b pb-2">Customer Information</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Full Name</label>
                                <input type="text" name="name" required value={formData.name} onChange={handleChange} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-brand-red focus:border-brand-red sm:text-sm p-3 border" placeholder="John Doe" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Phone Number</label>
                                <input type="tel" name="phone" required value={formData.phone} onChange={handleChange} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-brand-red focus:border-brand-red sm:text-sm p-3 border" placeholder="0550..." />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Wilaya</label>
                                <select name="wilaya" required value={formData.wilaya} onChange={handleChange} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-brand-red focus:border-brand-red sm:text-sm p-3 border bg-white">
                                    <option value="">Select Wilaya</option>
                                    {wilayas.map(w => <option key={w.id} value={w.name}>{w.id} - {w.name}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Daira (Municipality)</label>
                                <select name="daira" required value={formData.daira} onChange={handleChange} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-brand-red focus:border-brand-red sm:text-sm p-3 border bg-white" disabled={!formData.wilaya}>
                                    <option value="">Select Daira</option>
                                    {dairas.map(d => <option key={d} value={d}>{d}</option>)}
                                </select>
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Special Requests (Optional)</label>
                            <textarea name="specialRequests" rows="3" value={formData.specialRequests} onChange={handleChange} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-brand-red focus:border-brand-red sm:text-sm p-3 border" placeholder="Any specific instructions..."></textarea>
                        </div>
                    </div>

                    <div className="bg-gray-50 p-6 rounded-lg shadow-sm border border-gray-100">
                        <h2 className="text-xl font-semibold text-gray-800 border-b pb-2 mb-4">Order Summary</h2>
                        <p className="flex justify-between text-lg font-medium text-gray-900">
                            <span>Total</span>
                            <span className="text-brand-red font-bold">{cartTotal.toLocaleString()} DA</span>
                        </p>
                        <p className="text-sm text-gray-500 mt-2">Payment Method: <span className="font-medium text-gray-900">Cash on Delivery</span></p>
                    </div>

                    <button type="submit" disabled={loading} className="w-full flex justify-center py-4 px-4 border border-transparent rounded-md shadow-lg text-lg font-medium text-white bg-brand-red hover:bg-brand-red/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-red disabled:bg-gray-400 transition-all transform hover:-translate-y-0.5">
                        {loading ? 'Processing...' : 'Confirm Order'}
                    </button>
                </form>
            </div>
        </div>
    )
}
