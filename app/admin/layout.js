'use client';

import Link from 'next/link';
import '../globals.css';
// import { Inter } from 'next/font/google' // Inherited from root layout if not overridden? 
// Nested layouts in App Router inherit root layout styles/fonts usually. 
// But if I want a sidebar, I define it here.

export default function AdminLayout({ children }) {
    // Simple checks for auth could happen in middleware or here client-side
    // For MVP, we'll assume middleware or page-level check.

    return (
        <div className="min-h-screen bg-gray-100 flex flex-col">
            <nav className="bg-brand-dark text-white shadow-md">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16 items-center">
                        <div className="flex items-center">
                            <Link href="/admin/dashboard" className="text-xl font-bold text-white">
                                Admin Panel
                            </Link>
                            <div className="ml-10 flex items-baseline space-x-4">
                                <Link href="/admin/dashboard" className="hover:bg-brand-red px-3 py-2 rounded-md text-sm font-medium">Dashboard</Link>
                                <Link href="/admin/products" className="hover:bg-brand-red px-3 py-2 rounded-md text-sm font-medium">Products</Link>
                                <Link href="/admin/categories" className="hover:bg-brand-red px-3 py-2 rounded-md text-sm font-medium">Categories</Link>
                                <Link href="/admin/orders" className="hover:bg-brand-red px-3 py-2 rounded-md text-sm font-medium">Orders</Link>
                                <Link href="/" target="_blank" className="hover:bg-brand-teal px-3 py-2 rounded-md text-sm font-medium text-gray-300">View Site</Link>
                            </div>
                        </div>
                        <div>
                            <button onClick={() => { /* Logout logic */ document.cookie = 'token=; Max-Age=0'; window.location.href = '/admin/login'; }} className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium">
                                Logout
                            </button>
                        </div>
                    </div>
                </div>
            </nav>
            <main className="flex-1 max-w-7xl w-full mx-auto py-6 sm:px-6 lg:px-8">
                {children}
            </main>
        </div>
    )
}
