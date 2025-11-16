import express from 'express';
import dotenv from 'dotenv';
import sequelize from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import cartRoutes from './routes/cartRoutes.js';
import authMiddleware from './middlewares/authMiddleware.js';
import orderRoutes from './routes/orderRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/cart', authMiddleware, cartRoutes);
app.use('/api/orders', authMiddleware, orderRoutes);

sequelize.sync().then(() => {
    console.log('Database connected and synced');
}).catch(err => {
    console.error('Unable to connect to the database:', err);
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
