import Router from 'express';
import { checkout, viewOrders } from '../controllers/checkoutController.js';

const router = Router();

router.post('/checkout', checkout);
router.get('/orders', viewOrders);

export default router;