const { type } = require('express/lib/response');
const mongoose = require('mongoose');

const productshema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    price: {
        type: Number,
        require: [true, "price prvoide"],
    },
    featured: {
        type: Boolean,
        default: false,
    },
    reating: {
        type: Number,
        default:4.9,
    },
    createdAt:{
        type : Date,
        default : Date.now(),
    },
    company:{
        type : String,
        enum:{
            values :["apple","samsung","dell","mi"],
            message:`{VALUE} is not supported`,
        },
    },
})

module.exports=mongoose.model("product",productshema);