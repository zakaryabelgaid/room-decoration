'use client';

import { useState, useEffect } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function AdminOrders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [expandedOrderId, setExpandedOrderId] = useState(null);

    useEffect(() => {
        fetch('/api/orders')
            .then(res => res.json())
            .then(data => setOrders(data))
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    const toggleExpand = (id) => {
        setExpandedOrderId(expandedOrderId === id ? null : id);
    };

    if (loading) return <div className="p-8">Loading orders...</div>;

    return (
        <div>
            <h1 className="text-2xl font-bold mb-6 text-gray-800">Orders</h1>
            <div className="bg-white shadow-sm rounded-lg border border-gray-200 overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order ID</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                            <th className="px-6 py-3"></th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {orders.map((order) => (
                            <>
                                <tr key={order._id} className="hover:bg-gray-50 cursor-pointer" onClick={() => toggleExpand(order._id)}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{order.orderNumber}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        <div>{order.customer.name}</div>
                                        <div className="text-xs">{order.customer.phone}</div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-bold">{order.totalAmount.toLocaleString()} DA</td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                    ${order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                                                order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                                    'bg-gray-100 text-gray-800'}`}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        {new Date(order.createdAt).toLocaleDateString()}
                                    </td>
                                    <td className="px-6 py-4 text-right text-gray-500">
                                        {expandedOrderId === order._id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                                    </td>
                                </tr>
                                {expandedOrderId === order._id && (
                                    <tr className="bg-gray-50">
                                        <td colSpan="6" className="px-6 py-4">
                                            <div className="text-sm">
                                                <h4 className="font-semibold mb-2">Order Items:</h4>
                                                <ul className="list-disc pl-5 space-y-1">
                                                    {order.items.map((item, idx) => (
                                                        <li key={idx}>
                                                            <span className="font-medium">{item.product?.name || 'Unknown Product'}</span>
                                                            {item.color && <span className="text-gray-500"> ({item.color})</span>}
                                                            <span className="mx-2">x</span>
                                                            <span className="font-bold">{item.quantity}</span>
                                                            <span className="ml-4 text-gray-500">@ {item.priceAtTime.toLocaleString()} DA</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                                <div className="mt-4 border-t pt-2">
                                                    <p className="text-gray-600"><span className="font-medium">Wilaya:</span> {order.customer.wilaya}, {order.customer.daira}</p>
                                                    {order.customer.specialRequests && <p className="text-gray-600"><span className="font-medium">Note:</span> {order.customer.specialRequests}</p>}
                                                </div>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </>
                        ))}
                        {orders.length === 0 && <tr><td colSpan="6" className="px-6 py-12 text-center text-gray-500">No orders yet.</td></tr>}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
