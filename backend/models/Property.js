import mongoose from "mongoose";

const propertySchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, "Title is required"], trim: true },
    description: { type: String, default: "" },
    location: { type: String, required: [true, "Location is required"], trim: true },
    type: {
      type: String,
      enum: ["apartment", "house", "villa", "room", "pg"],
      required: [true, "Property type is required"]
    },
    rent: { type: Number, required: [true, "Rent is required"], min: [1, "Rent must be more than 0"] },
    bedrooms: { type: Number, default: 1, min: [0, "Bedrooms cannot be negative"] },
    amenities: { type: [String], default: [] },
    image: { type: String, default: "" },
    available: { type: Boolean, default: true },
    status: { type: String, enum: ["pending", "approved", "rejected"], default: "pending" },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
  },
  { timestamps: true }
);

propertySchema.index({ status: 1, location: 1, rent: 1 });

export default mongoose.model("Property", propertySchema);
