import express from 'express';
import { translateData } from '../controllers/translate.controller.js';

const router = express.Router();

router.post('/', translateData);

export default router;
