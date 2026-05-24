const express = require("express");
const router = express.Router();
const { createProductController , getAllProductsController , getSingleProductController , getProductPhotoController , deleteProductController , updateProductController , filterProductController , searchProductController } = require("../controllers/productControllers");
const { requireSignIn, isAdmin } = require("../middlewares/authMiddleware");
const formidable = require('express-formidable')

router.post("/create-product", requireSignIn, isAdmin,formidable(), createProductController)
router.get("/all-products",getAllProductsController)
router.get("/single-product/:slug",getSingleProductController)
router.get("/product-photo/:pid",getProductPhotoController)
router.delete("/delete-product/:pid",requireSignIn,isAdmin,deleteProductController)
router.put("/update-product/:pid",requireSignIn,isAdmin,formidable(),updateProductController)
router.post("/filter-product",filterProductController)
router.get("/search-product/:key",searchProductController)


module.exports = router;