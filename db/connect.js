// MongoDB સાથે connection બનાવે છે .env ની value થી:

const mongoose = require("mongoose");

const connectDB = () => {
    // console.log("Connect db");
    return mongoose.connect(process.env.MONGODB_URL);
    // return mongoose.connect(uri, {
    //     useNewUrlParser: true,
    //     useUnifiedTopology: true,
    // });
}

module.exports = connectDB;

