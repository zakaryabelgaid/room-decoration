import Link from 'next/link';

export default function Home() {
    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero Section */}
            <section className="relative bg-brand-cream/30 py-20 lg:py-32">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl lg:text-6xl font-extrabold text-brand-dark tracking-tight mb-6">
                        Elevate Your <span className="text-brand-red">Space</span> to Luxury
                    </h1>
                    <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto mb-8">
                        Discover our curated collection of handcrafted mirrors, consoles, and shelves designed to transform your space.
                    </p>
                    <div className="flex justify-center gap-4">
                        <Link href="/products" className="bg-brand-red text-white px-8 py-3 rounded-full font-semibold hover:bg-brand-red/90 transition shadow-lg shadow-brand-red/20">
                            Shop Now
                        </Link>
                        <Link href="/products?category=mirrors" className="bg-white text-brand-red border-2 border-brand-red px-8 py-3 rounded-full font-semibold hover:bg-gray-50 transition">
                            View Collection
                        </Link>
                    </div>
                </div>
            </section>

            {/* Categories Grid */}
            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-center mb-12 text-brand-dark">Shop by Category</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {['Mirrors', 'Consoles', 'Shelves'].map((cat) => (
                            <Link href={`/products?category=${cat.toLowerCase()}`} key={cat} className="group relative block h-80 overflow-hidden rounded-2xl bg-gray-100 shadow-md hover:shadow-xl transition duration-300">
                                {/* Placeholder color corresponding to brand palette roughly */}
                                <div className={`absolute inset-0 bg-brand-${cat === 'Mirrors' ? 'lightblue' : cat === 'Consoles' ? 'salmon' : 'teal'}/20 group-hover:scale-105 transition duration-500`} />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <span className="text-gray-400 text-lg">Image Placeholder</span>
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                                    <div>
                                        <h3 className="text-2xl font-bold text-white mb-2">{cat}</h3>
                                        <span className="text-white/80 text-sm font-medium group-hover:text-white transition group-hover:underline">Explore Collection &rarr;</span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}
