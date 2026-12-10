const mongoose = require("mongoose");
const User = require("./db");

mongoose.connect("YOUR_MONGODB_CONNECTION_STRING");

async function createUser() {
    const newUser = new User({
        username: "Rahul",
        email: "rahul@gmail.com",
        password: "123456"
    });

    await newUser.save();

    console.log("User created successfully!");
}

createUser();