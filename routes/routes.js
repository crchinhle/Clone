const express = require("express");
const router = express.Router();

const authController = require("../controllers/authController");
const orderController = require("../controllers/orderController");
const productController = require("../controllers/productController");
const requireAdmin = require("../middlewares/auth");
const upload = require("../middlewares/upload");

router.get("/", productController.index);

router.get("/product/:id", productController.productDetail);

router.post("/orders", orderController.createOrder);

router.get("/admin/login", authController.loginPage);

router.post("/admin/login", authController.login);

router.post("/admin/logout", authController.logout);

router.get("/admin", requireAdmin, productController.admin);

router.post(
  "/admin/add-product",
  requireAdmin,
  upload.single("image"),
  productController.addProduct
);

router.post("/admin/delete/:id", requireAdmin, productController.deleteProduct);

router.get("/admin/edit/:id", requireAdmin, productController.editProductPage);

router.post(
  "/admin/edit/:id",
  requireAdmin,
  upload.single("image"),
  productController.updateProduct
);

router.post(
  "/admin/orders/:id/status",
  requireAdmin,
  orderController.updateOrderStatus
);

module.exports = router;