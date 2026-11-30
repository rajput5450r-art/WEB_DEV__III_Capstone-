import express from "express";
import {
  createEnquiry,
  getMyEnquiries,
  getOwnerEnquiries,
  replyToEnquiry
} from "../controllers/enquiryController.js";
import { protect, allowRoles } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, allowRoles("tenant"), createEnquiry);
router.get("/mine", protect, allowRoles("tenant"), getMyEnquiries);
router.get("/owner", protect, allowRoles("owner"), getOwnerEnquiries);
router.put("/:id", protect, allowRoles("owner"), replyToEnquiry);

export default router;
