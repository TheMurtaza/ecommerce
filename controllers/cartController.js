import Cart from "../models/Cart.js";
import Product from "../models/Product.js";
import User from "../models/User.js";
import { fn, col, literal } from "sequelize";

/**
 * This function adds a product to the user's cart.
 * @param {Object} req 
 * @param {Object} res 
 * @returns {Promise<void>} JSON response with status and cart item  
 */
export async function addToCart(req, res) {
    const { productId, quantity } = req.body;
    try {
        const user = await User.findByPk(req.user.id);
        const product = await Product.findByPk(productId);
        if (!user || !product) {
            return res.status(404).json({ message: "User or Product not found" });
        }
        const cartItem = await Cart.create({ userId: user.id, productId: productId, quantity });
        res.status(201).json({ message: "Product added to cart", cartItem });
    } catch (error) {
        res.status(500).json({ message: "Failed to add to cart", error: error.message });
    }
}

/**
 * This function decreases the quantity of a product in the user's cart.
 * @param {Object} req 
 * @param {Object} res 
 * @returns {Promise<void>} JSON response with status and message  
 */
export async function decreaseFromCart(req, res) {
    const { productId } = req.params;
    try {
        const cartItem = await Cart.findOne({ where: { userId: req.user.id, productId } });
        if (!cartItem) {
            return res.status(404).json({ message: "Cart item not found" });
        }
        if (cartItem.quantity > 1) {
            cartItem.quantity -= 1;
            await cartItem.save();
            res.status(200).json({ message: "Cart item quantity decreased", cartItem });
        } else {
            await cartItem.destroy();
            res.status(200).json({ message: "Cart item removed as quantity reached zero" });
        }
    } catch (error) {
        res.status(500).json({ message: "Failed to decrease from cart", error: error.message });
    }
}

/**
 * This function removes a product from the user's cart.
 * @param {Object} req 
 * @param {Object} res 
 * @returns {Promise<void>} JSON response with status and message
 */
export async function removeProductFromCart(req, res) {
    const { productId } = req.params;
    try {
        const deleted = await Cart.destroy({
            where: { userId: req.user.id, productId }
        });

        if (!deleted) {
            return res.status(404).json({ message: "Product not found in cart" });
        }
        res.status(200).json({ message: "Product removed from cart" });
    } catch (error) {
        res.status(500).json({ message: "Failed to remove from cart", error: error.message });
    }
}

/**
 * This function retrieves the user's cart.
 * @param {Object} req 
 * @param {Object} res 
 * @returns {Promise<void>} JSON response with status and cart items 
 */
export async function viewCart(req, res) {
    if (!req.user) return res.status(400).json({ message: "User not found in request" });

    try {
        const cartItems = await Cart.findAll({
            attributes: [
                "productId",
                [fn("SUM", col("quantity")), "quantity"],
                [literal("SUM(quantity) * Product.price"), "totalPrice"]
            ],
            where: { userId: req.user.id },
            include: [
                {
                    model: Product,
                    attributes: ["name", "description", "price"]
                }
            ],
            group: ["productId"],
            order: [["productId", "ASC"]]
        });
        res.status(200).json({ cartItems });
    } catch (error) {
        res.status(500).json({ message: "Failed to retrieve cart", error: error.message });
    }
}
