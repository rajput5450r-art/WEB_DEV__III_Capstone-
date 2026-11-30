import mongoose from "mongoose";

const enquirySchema = new mongoose.Schema(
  {
    property: { type: mongoose.Schema.Types.ObjectId, ref: "Property", required: true },
    tenant: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    type: { type: String, enum: ["enquiry", "visit"], required: true },
    message: { type: String, default: "" },
    visitDate: { type: Date },
    status: { type: String, enum: ["pending", "replied", "accepted", "declined"], default: "pending" },
    reply: { type: String, default: "" }
  },
  { timestamps: true }
);

enquirySchema.index({ owner: 1, status: 1 });

export default mongoose.model("Enquiry", enquirySchema);
