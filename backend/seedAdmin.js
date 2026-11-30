import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import connectDB from "./config/db.js";
import User from "./models/User.js";

dotenv.config();

const createAdmin = async () => {
  await connectDB();

  try {
    const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
    const password = process.env.ADMIN_PASSWORD;

    if (!email || !password) {
      throw new Error("ADMIN_EMAIL and ADMIN_PASSWORD must be configured");
    }

    const admin = await User.findOne({ role: "admin" }).sort({ createdAt: 1 });
    const emailOwner = await User.findOne({ email });

    if (emailOwner && (!admin || !emailOwner._id.equals(admin._id))) {
      throw new Error("ADMIN_EMAIL is already used by another account");
    }

    const hashed = await bcrypt.hash(password, 10);
    if (admin) {
      admin.name = "Admin";
      admin.email = email;
      admin.password = hashed;
      admin.refreshToken = "";
      await admin.save();
      console.log("Admin credentials updated: " + email);
    } else {
      await User.create({ name: "Admin", email, password: hashed, role: "admin" });
      console.log("Admin created: " + email);
    }
  } finally {
    await mongoose.disconnect();
  }
};

createAdmin().catch((error) => {
  console.error("Admin seed failed:", error.message);
  process.exitCode = 1;
});
