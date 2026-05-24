const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      unique: true,
      lowercase: true,
    },

    description: {
      type: String,
      required: true,
      trim:true
    },

    price: {
      type: Number,
      required: true,
    },

    category: {
      type: mongoose.ObjectId,
      ref: "category",
      required: true,
    },

    quantity: {
      type: Number,
      required: true,
    },

    photo: {
      data:Buffer,
      contentType: String, 
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);