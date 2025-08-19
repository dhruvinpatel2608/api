// અહીં તું URL define કરે છે જે user/API caller access કરે છે.

const express = require("express");
const router = express.Router();


const {
  getAllProducts,
  getAllProductsalltesting,
} = require("../controllers/products");

// Route: /api/products/
router.route("/").get(getAllProducts);

// Route: /api/products/testing
router.route("/testing").get(getAllProductsalltesting);

module.exports = router;
