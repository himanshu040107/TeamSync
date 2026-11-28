require("dotenv").config();
const mongoose = require("mongoose");
const Employee = require("./src/models/employee.model");

const admin = {
  name: "TeamSync Admin",
  email: "admin@teamsync.local",
  password: "12345678",
  role: "admin",
  department: "management",
  status: "active",
};

async function seedAdmin() {
  try {
    await mongoose.connect(process.env.MONGO_URL);

    const existingAdmin = await Employee.findOne({ email: admin.email });
    if (existingAdmin) {
      console.log(`Admin account already exists: ${admin.email}`);
      return;
    }

    await Employee.create(admin);
    console.log(`Created admin account: ${admin.email}`);
  } catch (error) {
    console.error("Could not create admin account:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedAdmin();
