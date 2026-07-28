const mongoose = require('mongoose');

const merchantSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    businessName: { type: String, required: [true, 'Business name is required'], trim: true },
    description: { type: String, default: '' },
    category: { type: String, required: true },
    address: { type: String, default: '' },
    city: { type: String, required: true },
    state: { type: String, required: true },
    images: [
      {
        url: String,
        publicId: String,
      },
    ],
    rating: { type: Number, default: 0, min: 0, max: 5 },
    numReviews: { type: Number, default: 0 },
    availability: { type: Boolean, default: true },
    isApproved: { type: Boolean, default: false },
  },
  { timestamps: true }
);

merchantSchema.index({ businessName: 'text', description: 'text', category: 'text' });

module.exports = mongoose.model('Merchant', merchantSchema);
