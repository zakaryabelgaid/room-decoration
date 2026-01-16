import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Product from '@/models/Product';
import Category from '@/models/Category';

export async function GET(request) {
    await dbConnect();
    const { searchParams } = new URL(request.url);
    const categoryParam = searchParams.get('category');

    try {
        let filter = {};

        if (categoryParam) {
            // Check if it's an ObjectId (direct category link)
            if (categoryParam.match(/^[0-9a-fA-F]{24}$/)) {
                filter = { category: categoryParam };
            } else {
                // It's a slug or name, look up the category
                const categoryDoc = await Category.findOne({
                    slug: categoryParam.toLowerCase()
                });

                if (categoryDoc) {
                    filter = { category: categoryDoc._id };
                } else {
                    // Category not found by slug, return empty to avoid showing all products
                    return NextResponse.json([]);
                }
            }
        }

        const products = await Product.find(filter).populate('category');
        return NextResponse.json(products);
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

export async function POST(request) {
    await dbConnect();
    try {
        const body = await request.json();
        const product = await Product.create(body);
        return NextResponse.json(product, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 400 });
    }
}
