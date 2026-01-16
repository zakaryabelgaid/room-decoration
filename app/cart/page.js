'use client';

import { useCart } from '@/components/CartProvider';
import Link from 'next/link';
import Image from 'next/image';

export default function CartPage() {
    const { cart, removeFromCart, cartTotal } = useCart();

    if (cart.length === 0) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center space-y-4">
                <h2 className="text-2xl font-bold text-gray-900">Your cart is empty</h2>
                <Link href="/products" className="text-brand-red hover:underline font-medium">
                    Continue Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="bg-white min-h-screen py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-3xl font-bold text-brand-dark mb-12">Shopping Cart</h1>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    {/* Cart Items */}
                    <div className="lg:col-span-8">
                        <ul className="divide-y divide-gray-200 border-t border-b border-gray-200">
                            {cart.map((item, idx) => (
                                <li key={`${item.product._id}-${idx}`} className="flex py-6">
                                    <div className="flex-shrink-0 w-24 h-24 border border-gray-200 rounded-md overflow-hidden relative bg-gray-100">
                                        {item.product.images?.[0] ? (
                                            <Image
                                                src={item.product.images[0]}
                                                alt={item.product.name}
                                                fill
                                                className="object-cover object-center"
                                            />
                                        ) : <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">No Image</div>}
                                    </div>

                                    <div className="ml-4 flex-1 flex flex-col">
                                        <div>
                                            <div className="flex justify-between text-base font-medium text-gray-900">
                                                <h3>
                                                    <Link href={`/products/${item.product._id}`}>{item.product.name}</Link>
                                                </h3>
                                                <p className="ml-4 font-bold">{(item.product.price + (item.color?.priceAdjustment || 0)).toLocaleString()} DA</p>
                                            </div>
                                            <p className="mt-1 text-sm text-gray-500 capitalize">{item.product.category?.name}</p>
                                            {item.color && (
                                                <div className="mt-1 flex items-center text-sm text-gray-500">
                                                    <span className="w-4 h-4 rounded-full mr-2 border border-gray-300" style={{ backgroundColor: item.color.hexCode }}></span>
                                                    {item.color.name}
                                                </div>
                                            )}
                                        </div>
                                        <div className="flex-1 flex items-end justify-between text-sm">
                                            <p className="text-gray-500">Qty {item.quantity}</p>
                                            <button
                                                type="button"
                                                onClick={() => removeFromCart(item.product._id, item.color?.name)}
                                                className="font-medium text-brand-red hover:text-brand-red/80"
                                            >
                                                Remove
                                            </button>
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-4">
                        <div className="bg-gray-50 rounded-lg p-6 shadow-sm">
                            <h2 className="text-lg font-medium text-gray-900 mb-6">Order Summary</h2>
                            <div className="flow-root">
                                <dl className="-my-4 text-sm divide-y divide-gray-200">
                                    <div className="py-4 flex items-center justify-between">
                                        <dt className="text-gray-600">Subtotal</dt>
                                        <dd className="font-medium text-gray-900">{cartTotal.toLocaleString()} DA</dd>
                                    </div>
                                    <div className="py-4 flex items-center justify-between">
                                        <dt className="text-gray-600">Shipping</dt>
                                        <dd className="font-medium text-gray-900">Calculated at checkout</dd>
                                    </div>
                                    <div className="py-4 flex items-center justify-between border-t border-gray-200 pt-6">
                                        <dt className="text-base font-bold text-gray-900">Order Total</dt>
                                        <dd className="text-base font-bold text-brand-red">{cartTotal.toLocaleString()} DA</dd>
                                    </div>
                                </dl>
                            </div>

                            <div className="mt-8">
                                <Link
                                    href="/checkout"
                                    className="w-full flex justify-center items-center px-6 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-brand-red hover:bg-brand-red/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-red transition-all"
                                >
                                    Proceed to Checkout
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
