import express from 'express';
import { getMarketingData, addMarketingData } from '../controllers/marketingController.js';

const router = express.Router();

router.get('/', getMarketingData);
router.post('/', addMarketingData);

export default router;
