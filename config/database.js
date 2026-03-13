const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const db = new sqlite3.Database(path.join(__dirname, "..", "database.db"));

function ensureColumn(tableName, columnName, definition) {
	db.all(`PRAGMA table_info(${tableName})`, (err, columns) => {
		if (err) {
			console.error(`Failed to inspect table ${tableName}:`, err.message);
			return;
		}

		const hasColumn = columns.some((column) => column.name === columnName);

		if (!hasColumn) {
			db.run(
				`ALTER TABLE ${tableName} ADD COLUMN ${columnName} ${definition}`,
				(alterErr) => {
					if (alterErr) {
						console.error(
							`Failed to add ${columnName} to ${tableName}:`,
							alterErr.message
						);
					}
				}
			);
		}
	});
}

db.serialize(() => {

db.run(`
CREATE TABLE IF NOT EXISTS products(
id INTEGER PRIMARY KEY AUTOINCREMENT,
name TEXT,
price INTEGER,
description TEXT,
image TEXT
)
`);

db.run(`
CREATE TABLE IF NOT EXISTS orders(
id INTEGER PRIMARY KEY AUTOINCREMENT,
product_id INTEGER,
product_name TEXT,
customer TEXT,
address TEXT,
quantity INTEGER DEFAULT 1,
status TEXT DEFAULT 'Pending',
notes TEXT,
created_at TEXT DEFAULT CURRENT_TIMESTAMP
)
`);

ensureColumn("orders", "product_id", "INTEGER");
ensureColumn("orders", "quantity", "INTEGER DEFAULT 1");
ensureColumn("orders", "status", "TEXT DEFAULT 'Pending'");
ensureColumn("orders", "notes", "TEXT");
ensureColumn("orders", "created_at", "TEXT DEFAULT CURRENT_TIMESTAMP");

});

module.exports = db;