const productService = require("../services/productService");
const orderService = require("../services/orderService");

exports.index = async (req,res)=>{
  try {
    const search = (req.query.search || "").trim();
    const page = Number(req.query.page) || 1;
    const { products, pagination } = await productService.getProducts({
      search,
      page,
      pageSize: 6
    });

    res.render("index",{products, pagination, search});
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.productDetail = async (req,res)=>{
  try {
    const product = await productService.getProductDetail(req.params.id);

    if (!product) {
      return res.status(404).send("Product not found");
    }

    res.render("product",{product, ordered: req.query.ordered === "1"});
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.admin = async (req,res)=>{
  try {
    const productSearch = (req.query.productSearch || "").trim();
    const productPage = Number(req.query.productPage) || 1;
    const orderSearch = (req.query.orderSearch || "").trim();
    const orderPage = Number(req.query.orderPage) || 1;

    const [{ products, pagination: productPagination }, { orders, pagination: orderPagination }] = await Promise.all([
      productService.getProducts({ search: productSearch, page: productPage, pageSize: 5 }),
      orderService.getOrders({ search: orderSearch, page: orderPage, pageSize: 5 })
    ]);

    res.render("admin",{
      products,
      productPagination,
      productSearch,
      orders,
      orderPagination,
      orderSearch,
      section: req.query.section || "products"
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.addProduct = async (req,res)=>{
  try {
    const product = {
      name:req.body.name,
      price:req.body.price,
      description:req.body.description,
      image:req.file ? "/uploads/"+req.file.filename : ""
    };

    await productService.createProduct(product);
    res.redirect("/admin");
  } catch (error) {
    res.status(400).send(error.message);
  }
};

exports.deleteProduct = async (req,res)=>{
  try {
    await productService.deleteProduct(req.params.id);
    res.redirect("/admin");
  } catch (error) {
    res.status(400).send(error.message);
  }
};

exports.editProductPage = async (req,res)=>{
  try {
    const product = await productService.getProductDetail(req.params.id);

    if (!product) {
      return res.status(404).send("Product not found");
    }

    res.render("edit",{product});
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateProduct = async (req,res)=>{
  try {
    const product = {
      id: req.params.id,
      name: req.body.name,
      price: req.body.price,
      description: req.body.description,
      image: req.file ? "/uploads/"+req.file.filename : req.body.currentImage
    };
    
    await productService.updateProduct(req.params.id, product);
    res.redirect("/admin");
  } catch (error) {
    res.status(400).send(error.message);
  }
};