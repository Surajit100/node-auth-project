const mongoose = require("mongoose");

require("dotenv").config();

mongoose.connect(process.env.MONGO_URL);

const db = mongoose.connection;

db.on("connected", () => {
    console.log("MongoDB Connected");
});

db.on("error", (err) => {
    console.log("MongoDB Error:", err);
});

module.exports = db;