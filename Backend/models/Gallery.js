const mongoose = require('mongoose');

const gallerySchema = new mongoose.Schema(
  {
    imageUrl: { type: String, required: true },
    caption: { type: String, default: '' },
    category: {
      type: String,
      enum: ['Hair', 'Skin', 'Makeup', 'Nails', 'Massage', 'Other'],
      default: 'Other',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Gallery', gallerySchema);
