'use client';

import { useState, useEffect, Suspense } from 'react';
import ProductCard from '@/components/ProductCard';
import { useSearchParams } from 'next/navigation';

function ProductsList() {
    const searchParams = useSearchParams();
    const categoryParam = searchParams.get('category');

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchProducts() {
            setLoading(true);
            // let url = '/api/products'; // This variable is no longer needed

            try {
                const res = await fetch(`/api/products${categoryParam ? `?category=${categoryParam}` : ''}`);
                if (!res.ok) {
                    throw new Error('Failed to fetch products');
                }
                const data = await res.json();
                // Fallback if API returns error or non-array
                if (Array.isArray(data)) {
                    setProducts(data);
                } else {
                    console.error("API returned invalid data", data);
                    setProducts([]);
                }
            } catch (error) {
                console.error('Failed to fetch products', error);
            } finally {
                setLoading(false);
            }
        }
        fetchProducts();
    }, []);

    const filteredProducts = categoryParam
        ? products.filter(p =>
            (p.category?.name?.toLowerCase() === categoryParam.toLowerCase()) ||
            (p.category?.slug === categoryParam) ||
            (checkCategoryMatch(p, categoryParam))
        )
        : products;

    function checkCategoryMatch(product, param) {
        // Helper to handle potential text mismatch or ID usage
        return false;
    }

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-brand-red"></div>
        </div>
    );

    return (
        <div className="bg-white min-h-screen">
            <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
                <h2 className="text-3xl font-bold tracking-tight text-brand-dark mb-8 capitalize">
                    {categoryParam ? categoryParam : 'All Collection'}
                </h2>

                <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
                    {filteredProducts.map((product) => (
                        <ProductCard key={product._id} product={product} />
                    ))}
                </div>

                {filteredProducts.length === 0 && (
                    <div className="text-center py-20">
                        <p className="text-gray-500 text-lg">No products found in this category yet.</p>
                        <div className="mt-6">
                            <a href="/products" className="text-brand-red hover:underline font-semibold">View all products</a>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

export default function ProductsPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <ProductsList />
        </Suspense>
    )
}
