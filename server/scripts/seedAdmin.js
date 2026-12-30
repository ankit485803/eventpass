
require("dotenv").config();
const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");
const User = require("../models/User");

const seedAdmin = async () => {
  const { MONGO_URI, ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
  if (!MONGO_URI || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
    console.error("Missing MONGO_URI, ADMIN_EMAIL, or ADMIN_PASSWORD in .env");
    process.exit(1);
  }

  await mongoose.connect(MONGO_URI);

  const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 10);
  const existing = await User.findOne({ email: ADMIN_EMAIL.toLowerCase() });

  if (existing) {
    existing.role = "admin";
    existing.passwordHash = passwordHash;
    existing.name = ADMIN_NAME || existing.name;
    await existing.save();
    console.log(`Updated existing admin account: ${existing.email}`);
  } else {
    await User.create({
      name: ADMIN_NAME || "EventPass Admin",
      email: ADMIN_EMAIL.toLowerCase(),
      passwordHash,
      authProvider: "local",
      role: "admin",
    });
    console.log(`Created admin account: ${ADMIN_EMAIL.toLowerCase()}`);
  }

  await mongoose.disconnect();
};

seedAdmin().catch((err) => {
  console.error("Seed error:", err);
  process.exit(1);
});
