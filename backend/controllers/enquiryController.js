import Enquiry from "../models/Enquiry.js";
import Property from "../models/Property.js";
import asyncHandler from "../middleware/asyncHandler.js";

export const createEnquiry = asyncHandler(async (req, res) => {
  const { propertyId, type, message, visitDate } = req.body;

  if (type !== "enquiry" && type !== "visit") {
    res.status(400);
    throw new Error("Type must be enquiry or visit");
  }

  if (type === "visit" && !visitDate) {
    res.status(400);
    throw new Error("Please choose a visit date");
  }

  if (type === "enquiry" && !message) {
    res.status(400);
    throw new Error("Please write your question");
  }

  const property = await Property.findById(propertyId);
  if (!property || property.status !== "approved" || !property.available) {
    res.status(400);
    throw new Error("This property is not available");
  }

  const enquiry = await Enquiry.create({
    property: property._id,
    tenant: req.user.id,
    owner: property.owner,
    type,
    message,
    visitDate: type === "visit" ? visitDate : undefined
  });

  res.status(201).json(enquiry);
});

export const getMyEnquiries = asyncHandler(async (req, res) => {
  const enquiries = await Enquiry.find({ tenant: req.user.id })
    .populate("property", "title location")
    .sort({ createdAt: -1 });

  res.json(enquiries);
});

export const getOwnerEnquiries = asyncHandler(async (req, res) => {
  const enquiries = await Enquiry.find({ owner: req.user.id })
    .populate("property", "title location")
    .populate("tenant", "name email")
    .sort({ createdAt: -1 });

  res.json(enquiries);
});

export const replyToEnquiry = asyncHandler(async (req, res) => {
  const { status, reply } = req.body;

  const enquiry = await Enquiry.findById(req.params.id);
  if (!enquiry) {
    res.status(404);
    throw new Error("Enquiry not found");
  }

  if (enquiry.owner.toString() !== req.user.id) {
    res.status(403);
    throw new Error("This enquiry is not for you");
  }

  const allowed = enquiry.type === "visit" ? ["accepted", "declined"] : ["replied"];
  if (!allowed.includes(status)) {
    res.status(400);
    throw new Error("Status must be " + allowed.join(" or "));
  }

  enquiry.status = status;
  enquiry.reply = reply || "";
  await enquiry.save();

  res.json(enquiry);
});
