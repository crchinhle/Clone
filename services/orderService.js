const orderRepo = require("../repositories/orderRepository");

exports.createOrder = async (order) => {
	if (!order.productId) {
		throw new Error("Product is required");
	}

	if (!order.customer || !order.address) {
		throw new Error("Customer name and address are required");
	}

	const quantity = Math.max(Number(order.quantity) || 1, 1);

	return orderRepo.createOrder({
		...order,
		quantity,
		status: order.status || "Pending",
		notes: order.notes || ""
	});
};

exports.getOrders = async ({ search = "", page = 1, pageSize = 5 } = {}) => {
	const normalizedPageSize = Math.max(Number(pageSize) || 5, 1);
	const total = await orderRepo.countOrders({ search });
	const totalPages = Math.max(Math.ceil(total / normalizedPageSize), 1);
	const currentPage = Math.min(Math.max(Number(page) || 1, 1), totalPages);
	const orders = await orderRepo.getOrders({
		search,
		page: currentPage,
		pageSize: normalizedPageSize
	});

	return {
		orders,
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

exports.updateOrderStatus = async (id, status) => {
	const allowedStatuses = ["Pending", "Processing", "Completed", "Cancelled"];

	if (!allowedStatuses.includes(status)) {
		throw new Error("Invalid order status");
	}

	return orderRepo.updateOrderStatus(id, status);
};
