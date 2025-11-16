import sequelize from "../config/db.js ";
import { DECIMAL } from "sequelize";
import User from "./User.js";

const Order = sequelize.define("orders", {
  totalPrice: { type: DECIMAL(10, 2), allowNull: false },
});

Order.belongsTo(User, { foreignKey: "userId", onDelete: "CASCADE" });
User.hasMany(Order, { foreignKey: "userId" });

export default Order;