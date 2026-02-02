const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderLust";

main()
  .then(() => {
    console.log("connected to DB");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(MONGO_URL);
}
const initDB = async () => {
  await Listing.deleteMany({});
  console.log(initData.data);
  initData.data = initData.data.map((obj) => ({ ...obj, owner: "6921d2b4d802fe0843b49979"}));
  await Listing.insertMany(initData.data);
  console.log("data was initialized");
};
initDB();