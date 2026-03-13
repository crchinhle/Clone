const db = require("../config/database");

exports.getAllProducts = ({ search = "", page = 1, pageSize = 6 } = {}) => {
return new Promise((resolve,reject)=>{
const normalizedPage = Math.max(Number(page) || 1, 1);
const normalizedPageSize = Math.max(Number(pageSize) || 6, 1);
const searchTerm = `%${search.trim()}%`;
const offset = (normalizedPage - 1) * normalizedPageSize;

db.all(
"SELECT * FROM products WHERE name LIKE ? OR description LIKE ? ORDER BY id DESC LIMIT ? OFFSET ?",
[searchTerm, searchTerm, normalizedPageSize, offset],
(err,rows)=>{
if(err) reject(err);
resolve(rows);
}
);

});
};

exports.countProducts = ({ search = "" } = {}) => {
return new Promise((resolve,reject)=>{
const searchTerm = `%${search.trim()}%`;

db.get(
"SELECT COUNT(*) AS total FROM products WHERE name LIKE ? OR description LIKE ?",
[searchTerm, searchTerm],
(err,row)=>{
if(err) reject(err);
resolve(row ? row.total : 0);
}
);

});
};

exports.getProductById = (id) => {
return new Promise((resolve,reject)=>{

db.get("SELECT * FROM products WHERE id=?", [id], (err,row)=>{
if(err) reject(err);
resolve(row);
});

});
};

exports.addProduct = (product) => {

return new Promise((resolve,reject)=>{

db.run(
"INSERT INTO products(name,price,description,image) VALUES(?,?,?,?)",
[product.name,product.price,product.description,product.image],
err=>{
if(err) reject(err);
resolve();
}
);

});
};
exports.deleteProduct = (id)=>{
return new Promise((resolve,reject)=>{

db.run(
"DELETE FROM products WHERE id=?",
[id],
err=>{
if(err) reject(err);
resolve();
}
);

});
};

exports.updateProduct = (id, product)=>{
return new Promise((resolve,reject)=>{

db.run(
"UPDATE products SET name=?, price=?, description=?, image=? WHERE id=?",
[product.name, product.price, product.description, product.image, id],
err=>{
if(err) reject(err);
resolve();
}
);

});
};