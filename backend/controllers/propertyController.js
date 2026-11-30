import Property from "../models/Property.js";
import Enquiry from "../models/Enquiry.js";
import SavedProperty from "../models/SavedProperty.js";
import asyncHandler from "../middleware/asyncHandler.js";

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const addRange = (filter, field, min, max) => {
  if (min || max) {
    filter[field] = {};
    if (min) filter[field].$gte = Number(min);
    if (max) filter[field].$lte = Number(max);
  }
};

export const getProperties = asyncHandler(async (req, res) => {
  const { location, type, minRent, maxRent, minBedrooms, maxBedrooms, sort } = req.query;

  const filter = { status: "approved", available: true };

  if (location) filter.location = new RegExp(escapeRegex(location), "i");
  if (type) filter.type = type;
  addRange(filter, "rent", minRent, maxRent);
  addRange(filter, "bedrooms", minBedrooms, maxBedrooms);

  const sortOptions = {
    newest: { createdAt: -1 },
    rentAsc: { rent: 1 },
    rentDesc: { rent: -1 },
    bedrooms: { bedrooms: -1 }
  };

  const properties = await Property.find(filter)
    .populate("owner", "name")
    .sort(sortOptions[sort] || sortOptions.newest);

  res.json(properties);
});

export const getMyProperties = asyncHandler(async (req, res) => {
  const properties = await Property.find({ owner: req.user.id }).sort({ createdAt: -1 });
  res.json(properties);
});

export const getProperty = asyncHandler(async (req, res) => {
  const property = await Property.findById(req.params.id).populate("owner", "name");

  if (!property) {
    res.status(404);
    throw new Error("Property not found");
  }

  const isOwner = req.user && property.owner._id.toString() === req.user.id;
  const isAdmin = req.user && req.user.role === "admin";

  if (property.status !== "approved" && !isOwner && !isAdmin) {
    res.status(404);
    throw new Error("Property not found");
  }

  res.json(property);
});

export const createProperty = asyncHandler(async (req, res) => {
  const { title, description, location, type, rent, bedrooms, amenities, image } = req.body;

  const property = await Property.create({
    title,
    description,
    location,
    type,
    rent,
    bedrooms,
    amenities,
    image,
    owner: req.user.id
  });

  res.status(201).json(property);
});

export const updateProperty = asyncHandler(async (req, res) => {
  const property = await Property.findById(req.params.id);

  if (!property) {
    res.status(404);
    throw new Error("Property not found");
  }

  if (property.owner.toString() !== req.user.id) {
    res.status(403);
    throw new Error("This is not your property");
  }

  const fields = ["title", "description", "location", "type", "rent", "bedrooms", "amenities", "image", "available"];
  fields.forEach((field) => {
    if (req.body[field] !== undefined) {
      property[field] = req.body[field];
    }
  });

  if (property.status === "rejected") {
    property.status = "pending";
  }

  await property.save();
  res.json(property);
});

export const deleteProperty = asyncHandler(async (req, res) => {
  const property = await Property.findById(req.params.id);

  if (!property) {
    res.status(404);
    throw new Error("Property not found");
  }

  if (property.owner.toString() !== req.user.id) {
    res.status(403);
    throw new Error("This is not your property");
  }

  await Enquiry.deleteMany({ property: property._id });
  await SavedProperty.deleteMany({ property: property._id });
  await property.deleteOne();

  res.json({ message: "Property deleted" });
});
