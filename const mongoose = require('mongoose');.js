const mongoose = require('mongoose');

const GlobalConfigSchema = new mongoose.Schema({
  paymentGateways: {
    stripePublicKey: String,
    paypalClientId: String,
    vodafoneCashNumber: String,
    instaPayId: String
  },
  socialLinks: {
    whatsapp: String,
    instagram: String,
    linkedin: String
  },
  maintenanceMode: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('GlobalConfig', GlobalConfigSchema);
