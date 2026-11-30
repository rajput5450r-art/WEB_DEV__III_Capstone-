import express from "express";
import {
  getProperties,
  getMyProperties,
  getProperty,
  createProperty,
  updateProperty,
  deleteProperty
} from "../controllers/propertyController.js";
import { protect, softAuth, allowRoles } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getProperties);
router.get("/mine", protect, allowRoles("owner"), getMyProperties);
router.get("/:id", softAuth, getProperty);
router.post("/", protect, allowRoles("owner"), createProperty);
router.put("/:id", protect, allowRoles("owner"), updateProperty);
router.delete("/:id", protect, allowRoles("owner"), deleteProperty);

export default router;
