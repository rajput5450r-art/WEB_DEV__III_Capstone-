import crypto from "node:crypto";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import Property from "./models/Property.js";
import User from "./models/User.js";

dotenv.config();

const demoOwnerEmail = "demo.owner@renteasy.test";

const demoProperties = [
  {
    title: "Sunlit Apartment near Indiranagar Metro",
    description: "A bright, well-kept apartment close to metro access, cafes, and daily shopping.",
    location: "Indiranagar, Bengaluru",
    type: "apartment",
    rent: 32000,
    bedrooms: 2,
    amenities: ["Balcony", "Lift", "Covered parking"]
  },
  {
    title: "Family Home in Whitefield",
    description: "Spacious home in a quiet community with easy access to offices and schools.",
    location: "Whitefield, Bengaluru",
    type: "house",
    rent: 42000,
    bedrooms: 3,
    amenities: ["Garden", "Parking", "Security"]
  },
  {
    title: "Compact Studio in Koramangala",
    description: "Furnished studio suited to a single professional, near restaurants and transit.",
    location: "Koramangala, Bengaluru",
    type: "room",
    rent: 16000,
    bedrooms: 1,
    amenities: ["Furnished", "Wi-Fi", "Housekeeping"]
  },
  {
    title: "Garden Villa in Sarjapur",
    description: "A roomy villa with a private garden in a family-friendly gated community.",
    location: "Sarjapur Road, Bengaluru",
    type: "villa",
    rent: 65000,
    bedrooms: 4,
    amenities: ["Garden", "Clubhouse", "Two-car parking"]
  },
  {
    title: "Shared PG Stay in HSR Layout",
    description: "Clean shared accommodation close to restaurants, bus stops, and offices.",
    location: "HSR Layout, Bengaluru",
    type: "pg",
    rent: 9500,
    bedrooms: 1,
    amenities: ["Meals", "Wi-Fi", "Laundry"]
  },
  {
    title: "Quiet Apartment in Jayanagar",
    description: "Well-ventilated apartment on a tree-lined street near parks and shops.",
    location: "Jayanagar, Bengaluru",
    type: "apartment",
    rent: 28000,
    bedrooms: 2,
    amenities: ["Balcony", "Lift", "Water supply"]
  },
  {
    title: "Modern House in Electronic City",
    description: "Practical family home with a small patio and convenient commute options.",
    location: "Electronic City, Bengaluru",
    type: "house",
    rent: 35000,
    bedrooms: 3,
    amenities: ["Patio", "Parking", "Security"]
  },
  {
    title: "Furnished Room near MG Road",
    description: "Private furnished room with shared kitchen access in a central location.",
    location: "MG Road, Bengaluru",
    type: "room",
    rent: 14000,
    bedrooms: 1,
    amenities: ["Furnished", "Shared kitchen", "Wi-Fi"]
  },
  {
    title: "Classic Villa in Banashankari",
    description: "Independent home with generous living space and a peaceful neighborhood feel.",
    location: "Banashankari, Bengaluru",
    type: "villa",
    rent: 54000,
    bedrooms: 4,
    amenities: ["Terrace", "Garden", "Parking"]
  },
  {
    title: "Budget PG in Marathahalli",
    description: "Affordable accommodation with meals and easy access to the IT corridor.",
    location: "Marathahalli, Bengaluru",
    type: "pg",
    rent: 8500,
    bedrooms: 1,
    amenities: ["Meals", "Laundry", "Power backup"]
  },
  {
    title: "Bright Apartment in Pune Koregaon Park",
    description: "Airy apartment near cafes, local shops, and public transport connections.",
    location: "Koregaon Park, Pune",
    type: "apartment",
    rent: 30000,
    bedrooms: 2,
    amenities: ["Balcony", "Lift", "Gym"]
  },
  {
    title: "Independent Home in Baner",
    description: "Comfortable home with a private entrance in a well-connected residential area.",
    location: "Baner, Pune",
    type: "house",
    rent: 39000,
    bedrooms: 3,
    amenities: ["Parking", "Terrace", "Security"]
  },
  {
    title: "Furnished Room in Viman Nagar",
    description: "Ready-to-move room close to shops, transit, and the airport.",
    location: "Viman Nagar, Pune",
    type: "room",
    rent: 12500,
    bedrooms: 1,
    amenities: ["Furnished", "Wi-Fi", "Housekeeping"]
  },
  {
    title: "Family Villa in Wakad",
    description: "Large villa in a gated community with shared recreation facilities.",
    location: "Wakad, Pune",
    type: "villa",
    rent: 58000,
    bedrooms: 4,
    amenities: ["Clubhouse", "Garden", "Covered parking"]
  },
  {
    title: "Student PG near Hinjawadi",
    description: "Simple, comfortable PG accommodation with meals and regular housekeeping.",
    location: "Hinjawadi, Pune",
    type: "pg",
    rent: 7800,
    bedrooms: 1,
    amenities: ["Meals", "Wi-Fi", "Housekeeping"]
  },
  {
    title: "City Apartment in Andheri East",
    description: "Convenient apartment near metro and rail links, shops, and business districts.",
    location: "Andheri East, Mumbai",
    type: "apartment",
    rent: 48000,
    bedrooms: 2,
    amenities: ["Lift", "Security", "Power backup"]
  },
  {
    title: "Spacious House in Thane",
    description: "Family-friendly house near parks, schools, and everyday conveniences.",
    location: "Thane West, Mumbai",
    type: "house",
    rent: 44000,
    bedrooms: 3,
    amenities: ["Balcony", "Parking", "Children's play area"]
  },
  {
    title: "Private Room in Powai",
    description: "Furnished private room in a shared apartment near offices and lakeside paths.",
    location: "Powai, Mumbai",
    type: "room",
    rent: 18000,
    bedrooms: 1,
    amenities: ["Furnished", "Wi-Fi", "Shared kitchen"]
  },
  {
    title: "Premium Villa in Whitefield",
    description: "Well-appointed villa with outdoor space in a secure community.",
    location: "Whitefield, Bengaluru",
    type: "villa",
    rent: 72000,
    bedrooms: 4,
    amenities: ["Garden", "Clubhouse", "Security"]
  },
  {
    title: "Affordable PG in Aundh",
    description: "Convenient shared stay with essential amenities near colleges and offices.",
    location: "Aundh, Pune",
    type: "pg",
    rent: 9000,
    bedrooms: 1,
    amenities: ["Meals", "Laundry", "Wi-Fi"]
  }
];

const seedDemoProperties = async () => {
  await connectDB();

  try {
    let owner = await User.findOne({ email: demoOwnerEmail });
    if (owner && owner.role !== "owner") {
      throw new Error(`${demoOwnerEmail} exists but is not an owner account`);
    }

    if (!owner) {
      const password = crypto.randomBytes(32).toString("base64url");
      owner = await User.create({
        name: "RentEasy Demo Owner",
        email: demoOwnerEmail,
        password: await bcrypt.hash(password, 10),
        role: "owner"
      });
    }

    for (const property of demoProperties) {
      await Property.updateOne(
        { owner: owner._id, title: property.title },
        {
          $set: {
            ...property,
            owner: owner._id,
            status: "approved",
            available: true,
            image: ""
          }
        },
        { upsert: true, runValidators: true }
      );
    }

    console.log(`Seeded ${demoProperties.length} approved demo properties`);
  } finally {
    await mongoose.disconnect();
  }
};

seedDemoProperties().catch((error) => {
  console.error("Demo property seed failed:", error.message);
  process.exitCode = 1;
});
