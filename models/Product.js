import mongoose from 'mongoose';

const ProductSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: String,
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category' },
    price: { type: Number, required: true },
    deliveryPrice: { type: Number, default: 0 },
    homeDeliveryPrice: { type: Number, default: 0 },
    images: [String],
    colors: [{
        name: String,
        hexCode: String,
        priceAdjustment: { type: Number, default: 0 }
    }],
    stock: { type: Number, default: 0 },
    featured: { type: Boolean, default: false },
}, { timestamps: true });

export default mongoose.models.Product || mongoose.model('Product', ProductSchema);
