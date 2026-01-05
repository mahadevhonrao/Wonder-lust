const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing");

const MONGO_URL = "mongodb://127.0.0.1:27017/wonderlust";

async function main() {
  await mongoose.connect(MONGO_URL);
  console.log("connected to mongo db");

  await Listing.deleteMany({});
  await Listing.insertMany(initData.data);
  console.log("✅ Data inserted successfully!");

  mongoose.disconnect();
}

main().catch(err => console.error(err));