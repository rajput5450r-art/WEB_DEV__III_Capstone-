import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import connectDB from "./config/db.js";
import User from "./models/User.js";

dotenv.config();

const createAdmin = async () => {
  await connectDB();

  const email = process.env.ADMIN_EMAIL || "admin@renteasy.com";
  const password = process.env.ADMIN_PASSWORD || "admin123";

  const exists = await User.findOne({ email });
  if (exists) {
    console.log("Admin already exists");
    process.exit(0);
  }

  const hashed = await bcrypt.hash(password, 10);
  await User.create({ name: "Admin", email, password: hashed, role: "admin" });

  console.log("Admin created: " + email);
  process.exit(0);
};

createAdmin();
