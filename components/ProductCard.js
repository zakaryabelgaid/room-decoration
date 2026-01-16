import Link from 'next/link';
import Image from 'next/image';

export default function ProductCard({ product }) {
    return (
        <div key={product._id} className="group relative">
            <div className="aspect-[1/1] w-full overflow-hidden rounded-2xl bg-gray-200 lg:aspect-none group-hover:opacity-75 lg:h-80 relative shadow-sm">
                {product.images?.[0] ? (
                    <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        className="h-full w-full object-cover object-center lg:h-full lg:w-full"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                ) : (
                    <div className="h-full w-full flex items-center justify-center text-gray-400 bg-gray-100">No Image</div>
                )}
            </div>
            <div className="mt-4 flex justify-between">
                <div>
                    <h3 className="text-sm font-medium text-gray-900">
                        <Link href={`/products/${product._id}`}>
                            <span aria-hidden="true" className="absolute inset-0" />
                            {product.name}
                        </Link>
                    </h3>
                    <p className="mt-1 text-sm text-gray-500 capitalize">{product.category?.name || 'Decor'}</p>
                </div>
                <p className="text-sm font-bold text-brand-red">{product.price.toLocaleString()} DA</p>
            </div>
        </div>
    )
}
