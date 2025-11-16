import Router from 'express';
import { addToCart, viewCart, removeProductFromCart, decreaseFromCart } from '../controllers/cartController.js';

const router = Router();

router.post('/add', addToCart);
router.get('/', viewCart);
router.delete('/remove/:productId', removeProductFromCart);
router.put('/decrease/:productId', decreaseFromCart);

export default router;
