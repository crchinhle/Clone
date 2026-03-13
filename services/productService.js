const productRepo = require("../repositories/productRepository");

exports.getProducts = async ({ search = "", page = 1, pageSize = 6 } = {}) => {
const normalizedPageSize = Math.max(Number(pageSize) || 6, 1);
const total = await productRepo.countProducts({ search });
const totalPages = Math.max(Math.ceil(total / normalizedPageSize), 1);
const currentPage = Math.min(Math.max(Number(page) || 1, 1), totalPages);
const products = await productRepo.getAllProducts({
	search,
	page: currentPage,
	pageSize: normalizedPageSize
});

return {
products,
pagination: {
page: currentPage,
pageSize: normalizedPageSize,
total,
totalPages,
hasPrevious: currentPage > 1,
hasNext: currentPage < totalPages
}
};
};

exports.getProductDetail = async (id) => {

return await productRepo.getProductById(id);

};

exports.createProduct = async (product) => {

if(!product.name) {
throw new Error("Product name required");
}

return await productRepo.addProduct(product);

};

exports.deleteProduct = async (id)=>{
return await productRepo.deleteProduct(id);
};

exports.updateProduct = async (id, product)=>{
if(!product.name) {
throw new Error("Product name required");
}
return await productRepo.updateProduct(id, product);
};