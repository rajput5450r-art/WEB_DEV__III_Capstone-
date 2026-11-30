import express from "express";
import {
  getPendingProperties,
  setPropertyStatus,
  getAreaRent
} from "../controllers/adminController.js";
import { protect, allowRoles } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect, allowRoles("admin"));

router.get("/properties/pending", getPendingProperties);
router.put("/properties/:id/status", setPropertyStatus);
router.get("/area-rent", getAreaRent);

export default router;
