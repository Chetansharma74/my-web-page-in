import express from 'express';
import { body } from 'express-validator';
import { subscribe } from '../controllers/newsletterController.js';

const router = express.Router();

router.post(
  '/',
  [
    body('email').trim().isEmail().withMessage('Please provide a valid email address'),
  ],
  subscribe
);

export default router;
