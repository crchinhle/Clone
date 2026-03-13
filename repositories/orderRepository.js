const db = require("../config/database");

exports.createOrder = (order) => {
return new Promise((resolve, reject) => {
db.run(
"INSERT INTO orders(product_id, product_name, customer, address, quantity, status, notes) VALUES(?,?,?,?,?,?,?)",
[
order.productId,
order.productName,
order.customer,
order.address,
order.quantity,
order.status,
order.notes
],
function(err){
if(err) reject(err);
resolve({ id: this.lastID });
}
);
});
};

exports.getOrders = ({ search = "", page = 1, pageSize = 5 } = {}) => {
return new Promise((resolve, reject) => {
const normalizedPage = Math.max(Number(page) || 1, 1);
const normalizedPageSize = Math.max(Number(pageSize) || 5, 1);
const searchTerm = `%${search.trim()}%`;
const offset = (normalizedPage - 1) * normalizedPageSize;

db.all(
"SELECT * FROM orders WHERE product_name LIKE ? OR customer LIKE ? OR address LIKE ? OR status LIKE ? ORDER BY id DESC LIMIT ? OFFSET ?",
[searchTerm, searchTerm, searchTerm, searchTerm, normalizedPageSize, offset],
(err, rows) => {
if(err) reject(err);
resolve(rows);
}
);
});
};

exports.countOrders = ({ search = "" } = {}) => {
return new Promise((resolve, reject) => {
const searchTerm = `%${search.trim()}%`;

db.get(
"SELECT COUNT(*) AS total FROM orders WHERE product_name LIKE ? OR customer LIKE ? OR address LIKE ? OR status LIKE ?",
[searchTerm, searchTerm, searchTerm, searchTerm],
(err, row) => {
if(err) reject(err);
resolve(row ? row.total : 0);
}
);
});
};

exports.updateOrderStatus = (id, status) => {
return new Promise((resolve, reject) => {
db.run(
"UPDATE orders SET status=? WHERE id=?",
[status, id],
function(err){
if(err) reject(err);
resolve({ changes: this.changes });
}
);
});
};
