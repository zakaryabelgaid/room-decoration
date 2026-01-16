import mongoose from 'mongoose';

const OrderSchema = new mongoose.Schema({
    orderNumber: String,
    customer: {
        name: String,
        phone: String,
        wilaya: String,
        daira: String,
        specialRequests: String
    },
    items: [{
        product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
        color: String,
        quantity: Number,
        priceAtTime: Number
    }],
    totalAmount: Number,
    status: { type: String, default: 'pending', enum: ['pending', 'processing', 'shipped', 'delivered'] },
    paymentMethod: { type: String, default: 'cash_on_delivery' },
}, { timestamps: true });

export default mongoose.models.Order || mongoose.model('Order', OrderSchema);
