import express from "express";
import {
  saveProperty,
  getSavedProperties,
  removeSavedProperty
} from "../controllers/savedController.js";
import { protect, allowRoles } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, allowRoles("tenant"), saveProperty);
router.get("/", protect, allowRoles("tenant"), getSavedProperties);
router.delete("/:propertyId", protect, allowRoles("tenant"), removeSavedProperty);

export default router;
