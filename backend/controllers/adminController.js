import Property from "../models/Property.js";
import asyncHandler from "../middleware/asyncHandler.js";

export const getPendingProperties = asyncHandler(async (req, res) => {
  const properties = await Property.find({ status: "pending" })
    .populate("owner", "name email")
    .sort({ createdAt: -1 });

  res.json(properties);
});

export const setPropertyStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;

  if (status !== "approved" && status !== "rejected") {
    res.status(400);
    throw new Error("Status must be approved or rejected");
  }

  const property = await Property.findById(req.params.id);
  if (!property) {
    res.status(404);
    throw new Error("Property not found");
  }

  property.status = status;
  await property.save();

  res.json(property);
});

export const getAreaRent = asyncHandler(async (req, res) => {
  const result = await Property.aggregate([
    { $match: { status: "approved" } },
    {
      $group: {
        _id: "$location",
        averageRent: { $avg: "$rent" },
        totalProperties: { $sum: 1 }
      }
    },
    {
      $project: {
        _id: 0,
        location: "$_id",
        averageRent: { $round: ["$averageRent", 0] },
        totalProperties: 1
      }
    },
    { $sort: { averageRent: -1 } }
  ]);

  res.json(result);
});
