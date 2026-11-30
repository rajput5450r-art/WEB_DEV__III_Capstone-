import SavedProperty from "../models/SavedProperty.js";
import Property from "../models/Property.js";
import asyncHandler from "../middleware/asyncHandler.js";

export const saveProperty = asyncHandler(async (req, res) => {
  const { propertyId } = req.body;

  const property = await Property.findById(propertyId);
  if (!property || property.status !== "approved") {
    res.status(404);
    throw new Error("Property not found");
  }

  const already = await SavedProperty.findOne({ tenant: req.user.id, property: propertyId });
  if (already) {
    res.status(400);
    throw new Error("Already saved");
  }

  const saved = await SavedProperty.create({ tenant: req.user.id, property: propertyId });
  res.status(201).json(saved);
});

export const getSavedProperties = asyncHandler(async (req, res) => {
  const saved = await SavedProperty.find({ tenant: req.user.id })
    .populate("property")
    .sort({ createdAt: -1 });

  res.json(saved);
});

export const removeSavedProperty = asyncHandler(async (req, res) => {
  await SavedProperty.deleteOne({ tenant: req.user.id, property: req.params.propertyId });
  res.json({ message: "Removed from saved" });
});
