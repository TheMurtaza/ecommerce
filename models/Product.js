import { INTEGER, STRING, DECIMAL } from 'sequelize';
import sequelize from '../config/db.js';

const Product = sequelize.define('products', {
    id: {
        type: INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    name: {
        type: STRING,
        allowNull: false,
    },
    description: {
        type: STRING,
        allowNull: false,
    },
    price: {
        type: DECIMAL(10, 2),
        allowNull: false,
    },
}, {
    timestamps: true,
});

export default Product;
