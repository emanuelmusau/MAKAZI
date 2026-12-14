const mongoose = require("mongoose");

const propertySchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    name: { type: String, required: true, trim: true, maxlength: 120 },
    address: { type: String, required: true, trim: true, maxlength: 200 },
    type: {
      type: String,
      enum: ["Apartment", "Townhouse", "Studio", "Detached house"],
      default: "Apartment",
    },
    bedrooms: { type: Number, required: true, min: 0, max: 50 },
    rent: { type: Number, required: true, min: 0 },
    status: { type: String, enum: ["Occupied", "Vacant"], default: "Vacant" },
    tenant: {
      type: String,
      trim: true,
      maxlength: 120,
      default: "Available now",
    },
    image: { type: String, trim: true, maxlength: 1000, default: "" },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Property", propertySchema);
