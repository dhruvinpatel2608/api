require("dotenv").config();
const req = require("express/lib/request");
const connectDB=require("./db/connect");

const product = require("./models/product");
const productjson = require("./products.json");


const start=async ()=> {
    try {
        await connectDB(process.env.MONGODB_URL)
        await product.deleteMany();
        await product.create(productjson);
        console.log("success");
    } catch (error) {
        console.log(error);
    }
}
start();