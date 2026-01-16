import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Order from '@/models/Order';
import Product from '@/models/Product';

export async function GET() {
    await dbConnect();
    try {
        const ordersCount = await Order.countDocuments();
        const productsCount = await Product.countDocuments();

        // Revenue calc (simplified)
        const orders = await Order.find({ status: { $ne: 'cancelled' } });
        const revenue = orders.reduce((acc, order) => acc + (order.totalAmount || 0), 0);

        return NextResponse.json({
            orders: ordersCount,
            revenue,
            products: productsCount
        });
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
