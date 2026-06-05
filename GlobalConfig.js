import mongoose from 'mongoose';

const GlobalConfigSchema = new mongoose.Schema({
  phoneNumber: String,
  whatsapp: String,
  instagram: String,
  linkedin: String,
  stripePublicKey: String,
  paypalClientId: String,
  walletName: String,
  walletNumber: String,
  apiKeys: {
    stripe: String,
    paypal: String
  },
  maintenanceMode: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.models.GlobalConfig || mongoose.model('GlobalConfig', GlobalConfigSchema);
