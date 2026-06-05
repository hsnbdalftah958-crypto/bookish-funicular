import mongoose from 'mongoose';

const OrderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  orderItems: [
    {
      title: { type: String, required: true },
      quantity: { type: Number, required: true },
      price: { type: Number, required: true },
      product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true }
    }
  ],
  shippingAddress: { type: String, required: true },
  paymentMethod: { type: String, required: true }, // e.g., 'Stripe', 'PayPal', 'Cash'
  totalPrice: { type: Number, required: true },
  isPaid: { type: Boolean, default: false },
  paidAt: { Date },
  isDelivered: { type: Boolean, default: false },
  deliveredAt: { Date }
}, { timestamps: true });

export default mongoose.models.Order || mongoose.model('Order', OrderSchema);