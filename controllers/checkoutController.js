import Cart from "../models/Cart.js";
import Product from "../models/Product.js";
import Order from "../models/Order.js";
import OrderItem from "../models/OrderItem.js";

/**
 * This function handles the checkout process for a user's cart.
 * @param {Object} req 
 * @param {Object} res 
 * @returns {Promise<void>} JSON response with status and order details
 */
export async function checkout(req, res) {
    if (!req.user) return res.status(400).json({ message: "User not found in request" });

    const transaction = await Order.sequelize.transaction();

    try {
        const cartItems = await Cart.findAll({
            where: { userId: req.user.id },
            include: [Product],
            transaction,
            lock: true
        });

        if (cartItems.length === 0) {
            await transaction.rollback();
            return res.status(400).json({ message: "Cart is empty" });
        }

        const totalPrice = cartItems.reduce((total, item) => {
            return total + item.quantity * parseFloat(item.product.price);
        }, 0);

        const order = await Order.create({
            userId: req.user.id,
            totalPrice,
        }, { transaction });

        const orderItems = cartItems.map(item => ({
            orderId: order.id,
            productId: item.productId,
            quantity: item.quantity,
            price: item.product.price,
        }));

        await OrderItem.bulkCreate(orderItems, { transaction });
        await Cart.destroy({ where: { userId: req.user.id }, transaction });
        await transaction.commit();

        res.status(201).json({ message: "Checkout successful", orderId: order.id });
    } catch (error) {
        await transaction.rollback();
        res.status(500).json({ message: "Checkout failed", error: error.message });
    }
}

/**
 * This function retrieves all orders for a user.
 * @param {Object} req 
 * @param {Object} res 
 * @returns {Promise<void>} JSON response with status and orders
 */
export async function viewOrders(req, res) {
    if (!req.user) return res.status(400).json({ message: "User not found in request" });

    try {
        const orders = await Order.findAll({
            where: { userId: req.user.id },
            include: [{
                model: OrderItem,
                include: [Product],
            }],
        });

        res.status(200).json({ orders });
    } catch (error) {
        res.status(500).json({ message: "Failed to retrieve orders", error: error.message });
    }
}