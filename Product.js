import mongoose from 'mongoose';

const ProductSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true, trim: true },
  price: { type: Number, required: true, min: 0 },
  imageUrl: { type: String, default: '/images/placeholder.png' },
  modelUrl: { type: String, default: '' },
  category: { type: String, default: 'default' },
  active: { type: Boolean, default: true },
  countInStock: { type: Number, required: true, default: 0 }
}, { timestamps: true });

export default mongoose.models.Product || mongoose.model('Product', ProductSchema);
