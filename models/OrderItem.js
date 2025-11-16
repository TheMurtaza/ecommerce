import sequelize from "../config/db.js";
import { INTEGER, DECIMAL } from "sequelize";
import Product from "./Product.js";
import Order from "./Order.js";

const OrderItem = sequelize.define("orderItems", {
  quantity: { type: INTEGER, allowNull: false },
  price: { type: DECIMAL(10, 2), allowNull: false },
});

OrderItem.belongsTo(Order);
OrderItem.belongsTo(Product);

export default OrderItem;
