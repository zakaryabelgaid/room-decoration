'use client';

import { useState, useEffect } from 'react';
import { useCart } from '@/components/CartProvider';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import { Minus, Plus } from 'lucide-react';

export default function ProductDetail() {
    const { id } = useParams();
    const { addToCart } = useCart();
    const [product, setProduct] = useState(null);
    const [selectedColor, setSelectedColor] = useState(null);
    const [loading, setLoading] = useState(true);
    const [adding, setAdding] = useState(false);

    // New Feature States
    const [activeImageIndex, setActiveImageIndex] = useState(0);
    const [quantity, setQuantity] = useState(1);

    const handleAddToCart = () => {
        setAdding(true);
        addToCart(product, selectedColor, quantity);
        setTimeout(() => setAdding(false), 1000);
    };

    const handleQuantityChange = (change) => {
        const newQty = quantity + change;
        if (newQty >= 1 && newQty <= (product?.stock || 50)) {
            setQuantity(newQty);
        }
    };

    useEffect(() => {
        async function fetchProduct() {
            if (!id) return;
            try {
                const res = await fetch(`/api/products/${id}`);
                if (!res.ok) throw new Error('Product not found');
                const data = await res.json();
                setProduct(data);
                if (data.colors && data.colors.length > 0) {
                    setSelectedColor(data.colors[0]);
                }
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        }
        fetchProduct();
    }, [id]);

    if (loading) return <div className="min-h-screen flex justify-center items-center">Loading...</div>;
    if (!product) return <div className="min-h-screen flex justify-center items-center">Product not found</div>;

    const currentPrice = product.price + (selectedColor?.priceAdjustment || 0);
    const activeImage = product.images && product.images.length > 0 ? product.images[activeImageIndex] : null;

    return (
        <div className="bg-white min-h-screen">
            <div className="pt-6 pb-16 sm:pb-24">
                <div className="mx-auto mt-8 max-w-2xl px-4 sm:px-6 lg:max-w-7xl lg:px-8">
                    <div className="lg:grid lg:grid-cols-2 lg:gap-x-8 lg:items-start">
                        {/* Image Gallery */}
                        <div className="flex flex-col-reverse">
                            {/* Detailed Images Grid */}
                            {product.images.length > 1 && (
                                <div className="mx-auto mt-6 hidden w-full max-w-2xl sm:block lg:max-w-none">
                                    <div className="grid grid-cols-4 gap-6" aria-orientation="horizontal" role="tablist">
                                        {product.images.map((img, idx) => (
                                            <button
                                                key={idx}
                                                className={`relative flex h-24 cursor-pointer items-center justify-center rounded-md bg-white text-sm font-medium uppercase text-gray-900 hover:bg-gray-50 focus:outline-none focus:ring focus:ring-opacity-50 focus:ring-offset-4
                                                    ${idx === activeImageIndex ? 'ring-brand-red ring-2 ring-offset-2' : 'ring-transparent'}
                                                `}
                                                onClick={() => setActiveImageIndex(idx)}
                                            >
                                                <span className="absolute inset-0 overflow-hidden rounded-md">
                                                    <Image src={img} alt="" fill className="object-cover object-center" />
                                                </span>
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Main Image */}
                            <div className="aspect-w-1 aspect-h-1 w-full relative h-[500px] overflow-hidden rounded-lg bg-gray-100">
                                {activeImage ? (
                                    <Image
                                        src={activeImage}
                                        alt={product.name}
                                        fill
                                        className="object-cover object-center"
                                    />
                                ) : <div className="flex items-center justify-center h-full text-gray-400">No Image</div>}
                            </div>
                        </div>

                        {/* Product Info */}
                        <div className="mt-10 px-4 sm:mt-16 sm:px-0 lg:mt-0">
                            <h1 className="text-3xl font-bold tracking-tight text-brand-dark">{product.name}</h1>

                            <div className="mt-3">
                                <p className="text-3xl tracking-tight text-brand-red font-bold">{currentPrice.toLocaleString()} DA</p>
                            </div>

                            <div className="mt-6">
                                <h3 className="sr-only">Description</h3>
                                <div className="space-y-6 text-base text-gray-700">
                                    <p>{product.description}</p>
                                </div>
                            </div>

                            <div className="mt-6">
                                {/* Colors */}
                                {product.colors && product.colors.length > 0 && (
                                    <div className="mt-8">
                                        <h3 className="text-sm font-medium text-gray-900">Color: <span className="text-gray-500 font-normal">{selectedColor?.name}</span></h3>
                                        <div className="mt-2 flex items-center space-x-3">
                                            {product.colors.map((color) => (
                                                <button
                                                    key={color.name}
                                                    onClick={() => setSelectedColor(color)}
                                                    className={`
                                          h-8 w-8 rounded-full border border-black border-opacity-10 focus:outline-none transition-all
                                          ${selectedColor?.name === color.name ? 'ring-2 ring-offset-2 ring-brand-red scale-110' : ''}
                                      `}
                                                    style={{ backgroundColor: color.hexCode }}
                                                    title={`${color.name}${color.priceAdjustment ? ` (+${color.priceAdjustment} DA)` : ''}`}
                                                />
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Quantity */}
                                <div className="mt-8">
                                    <h3 className="text-sm font-medium text-gray-900">Quantity</h3>
                                    <div className="flex items-center mt-2 border border-gray-300 rounded-md w-32">
                                        <button onClick={() => handleQuantityChange(-1)} className="px-3 py-2 text-gray-600 hover:text-brand-red disabled:opacity-50" disabled={quantity <= 1}>
                                            <Minus size={16} />
                                        </button>
                                        <input
                                            type="number"
                                            min="1"
                                            max={product.stock}
                                            value={quantity}
                                            onChange={(e) => {
                                                const val = parseInt(e.target.value);
                                                if (!isNaN(val) && val >= 1 && val <= product.stock) {
                                                    setQuantity(val);
                                                }
                                            }}
                                            className="flex-1 w-full text-center border-none focus:ring-0 p-0 text-gray-900 font-medium appearance-none"
                                        />
                                        <button onClick={() => handleQuantityChange(1)} className="px-3 py-2 text-gray-600 hover:text-brand-red" disabled={quantity >= product.stock}>
                                            <Plus size={16} />
                                        </button>
                                    </div>
                                </div>

                                <div className="mt-10 flex">
                                    <button
                                        onClick={handleAddToCart}
                                        disabled={adding}
                                        className={`flex max-w-xs flex-1 items-center justify-center rounded-md border border-transparent px-8 py-3 text-base font-medium text-white sm:w-full transition-colors shadow-lg
                                            ${adding ? 'bg-green-600' : 'bg-brand-red hover:bg-brand-red/90'}
                                            focus:outline-none focus:ring-2 focus:ring-offset-2
                                            ${adding ? 'focus:ring-green-500' : 'focus:ring-brand-red'}
                                        `}
                                    >
                                        {adding ? 'Added!' : 'Add to cart'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
