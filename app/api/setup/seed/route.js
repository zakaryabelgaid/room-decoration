import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Product from '@/models/Product';
import Category from '@/models/Category';

export async function GET() {
    await dbConnect();

    try {
        // 1. Categories
        const categoriesData = [
            { name: 'Mirrors', slug: 'mirrors' },
            { name: 'Consoles', slug: 'consoles' },
            { name: 'Shelves', slug: 'shelves' }
        ];

        const categoryDocs = [];
        for (const cat of categoriesData) {
            let doc = await Category.findOne({ slug: cat.slug });
            if (!doc) {
                doc = await Category.create(cat);
            }
            categoryDocs.push(doc);
        }

        const mirrorId = categoryDocs.find(c => c.slug === 'mirrors')._id;
        const consoleId = categoryDocs.find(c => c.slug === 'consoles')._id;
        const shelfId = categoryDocs.find(c => c.slug === 'shelves')._id;

        // 2. Products (2 of each)
        const productsData = [
            // MIRRORS
            {
                name: 'Round Gold Mirror',
                description: 'Elegant round mirror with gold finishing. Perfect for entryways.',
                price: 15000,
                stock: 10,
                category: mirrorId,
                images: ['https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&q=80&w=600'],
                colors: [{ name: 'Gold', hexCode: '#FFD700', priceAdjustment: 0 }]
            },
            {
                name: 'Large Arch Mirror',
                description: 'Statement floor mirror with arch design.',
                price: 28000,
                stock: 5,
                category: mirrorId,
                images: ['https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&q=80&w=600'], // Using same fallback image for now
                colors: [{ name: 'Black', hexCode: '#000000', priceAdjustment: 0 }]
            },

            // CONSOLES
            {
                name: 'Minimalist Console Table',
                description: 'Modern console table for your hallway.',
                price: 25000,
                stock: 5,
                category: consoleId,
                images: ['https://images.unsplash.com/photo-1555529733-0e670560f7e1?auto=format&fit=crop&q=80&w=600'],
                colors: [{ name: 'Black', hexCode: '#000000', priceAdjustment: 0 }, { name: 'White', hexCode: '#FFFFFF', priceAdjustment: 1000 }]
            },
            {
                name: 'Marble Top Console',
                description: 'Luxury console with faux marble top and gold legs.',
                price: 35000,
                stock: 3,
                category: consoleId,
                images: ['https://images.unsplash.com/photo-1555529733-0e670560f7e1?auto=format&fit=crop&q=80&w=600'],
                colors: [{ name: 'Gold/White', hexCode: '#F5F5DC', priceAdjustment: 0 }]
            },

            // SHELVES
            {
                name: 'Floating Shelf Set',
                description: 'Set of 3 floating shelves.',
                price: 4500,
                stock: 20,
                category: shelfId,
                images: ['https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&q=80&w=600'],
                colors: []
            },
            {
                name: 'Corner Shelf Unit',
                description: 'Space-saving corner shelf unit 5-tier.',
                price: 6500,
                stock: 12,
                category: shelfId,
                images: ['https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&q=80&w=600'],
                colors: [{ name: 'Wood', hexCode: '#8B4513', priceAdjustment: 0 }]
            }
        ];

        for (const prod of productsData) {
            // Check if exists by name to avoid dupes on reload
            const exists = await Product.findOne({ name: prod.name });
            if (!exists) {
                await Product.create(prod);
            }
        }

        return NextResponse.json({ message: 'Database seeded successfully', categories: categoriesData.map(c => c.name), products: productsData.map(p => p.name) });

    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
