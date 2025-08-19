// અહીં તું API ની logic લખે છે — જેમ કે data DB માંથી લાવવું કે insert/update/delete કરવું
// const { model } = require("mongoose");
const product = require("../models/product");
// const product = require("../models/product");

// const getAllProducts = async (req, res) => {
//   const data =await product.find({}); //data are get means data read karva mate
//   res.status(200).json({ data });
// }

const getAllProducts = async (req, res) => {
  const { company, name, sort, select } = req.query;
  const queryobject = {};

  if (company) {
    queryobject.company = company;
    // console.log()
  }

  if (name) {
    queryobject.name = { $regex: name, $options: "i" };//i represnts in case-senstives & regex in full text search solutions
    //  console.log()
  }

  let product1 = product.find(queryobject);
  if (sort) {
    let sortfix = sort.split(",").join(" ");
    // queryobject.sort=sort;
    product1 = product1.sort(sortfix);
  }


  if (select) {
    let selectfix = select.split(",").join(" ");
    // queryobject.sort=sort;
    product1 = product1.sort(selectfix);
  }

  let page = (req.query.page) || 1;
  let limit = (req.query.limit) || 3;

  let skip = (page - 1) * limit;
  product1 = product1.skip(skip).limit(limit);

  console.log(queryobject);

  const products = await product1;
  console.log(req.query)
  res.status(200).json({ products ,nbHits:product.length});
}


const getAllProductsalltesting = async (req, res) => {
  const data = await product.find(req.query).select("price name");//sort represnt in asc and dec order set
  console.log(req.query);
  res.status(200).json({ data });
}

module.exports = {
  getAllProducts,
  getAllProductsalltesting,
};


