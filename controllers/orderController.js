const orderService = require("../services/orderService");
const productService = require("../services/productService");

exports.createOrder = async (req, res) => {
	try {
		const product = await productService.getProductDetail(req.body.productId);

		if (!product) {
			return res.status(404).send("Product not found");
		}

		await orderService.createOrder({
			productId: product.id,
			productName: product.name,
			customer: req.body.customer,
			address: req.body.address,
			quantity: req.body.quantity,
			notes: req.body.notes
		});

		res.redirect(`/product/${product.id}?ordered=1`);
	} catch (error) {
		res.status(400).send(error.message);
	}
};

exports.updateOrderStatus = async (req, res) => {
	try {
		await orderService.updateOrderStatus(req.params.id, req.body.status);
		res.redirect("/admin?section=orders");
	} catch (error) {
		res.status(400).send(error.message);
	}
};
