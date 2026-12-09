import express from 'express'
import { authMiddleware } from '../middleware/jwt.js';
import paymentController from '../Order/paymentController.js';
import webhooks from '../Order/webhook.js';

const orderRouter = express.Router();

orderRouter.post("/checkout",authMiddleware,paymentController);
orderRouter.post("/webhook",webhooks);

export default orderRouter