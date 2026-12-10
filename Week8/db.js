const mongoose = require("mongoose");

// 1. Create schema
const userSchema = new mongoose.Schema({
    username: String,
    email: String,
    password: String
});

// 2. Create model
const User = mongoose.model("User", userSchema);

// 3. Export model
module.exports = User;