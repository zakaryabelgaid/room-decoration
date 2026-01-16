'use client';

import { useEffect, useState } from 'react';

export default function AdminDashboard() {
    const [stats, setStats] = useState({ orders: 0, revenue: 0, products: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/api/stats')
            .then(res => res.json())
            .then(data => setStats(data))
            .catch(err => console.error(err))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <div className="p-8 text-center text-gray-500">Loading dashboard data...</div>;

    return (
        <div>
            <h1 className="text-2xl font-bold mb-6 text-gray-800">Dashboard</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                    <h2 className="text-gray-500 text-sm font-medium uppercase">Total Orders</h2>
                    <p className="mt-2 text-3xl font-bold text-gray-900">{stats.orders}</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                    <h2 className="text-gray-500 text-sm font-medium uppercase">Total Revenue</h2>
                    <p className="mt-2 text-3xl font-bold text-brand-red">{stats.revenue?.toLocaleString() || 0} DA</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                    <h2 className="text-gray-500 text-sm font-medium uppercase">Total Products</h2>
                    <p className="mt-2 text-3xl font-bold text-gray-900">{stats.products}</p>
                </div>
            </div>

            <div className="mt-8 bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                <h2 className="text-lg font-semibold text-gray-800 mb-4">Recent Activity</h2>
                <p className="text-gray-500 text-sm">No recent activity to display.</p>
            </div>
        </div>
    );
}
