import Link from 'next/link';
import { Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-brand-dark text-white">
            <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div>
                        <h3 className="text-xl font-bold mb-4 text-brand-salmon">Room Decoration</h3>
                        <p className="text-gray-300 text-sm">
                            Elevate your living space with our premium handcrafted decor items.
                        </p>
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
                        <ul className="space-y-2 text-sm text-gray-300">
                            <li><Link href="/" className="hover:text-white">Home</Link></li>
                            <li><Link href="/products" className="hover:text-white">Products</Link></li>
                            <li><Link href="/cart" className="hover:text-white">Cart</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Contact</h3>
                        <div className="flex space-x-4">
                            <Instagram className="h-6 w-6 hover:text-brand-purple cursor-pointer" />
                            <Facebook className="h-6 w-6 hover:text-brand-teal cursor-pointer" />
                        </div>
                    </div>
                </div>
                <div className="mt-8 border-t border-gray-700 pt-8 text-center text-sm text-gray-400">
                    &copy; {new Date().getFullYear()} Room Decoration. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
