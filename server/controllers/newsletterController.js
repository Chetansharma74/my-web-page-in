import Subscriber from '../models/Subscriber.js';
import { validationResult } from 'express-validator';

// @desc    Subscribe to newsletter
// @route   POST /api/newsletter
export const subscribe = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { email } = req.body;

    // Check if already subscribed
    const existing = await Subscriber.findOne({ email: email.toLowerCase() });
    if (existing) {
      if (existing.active) {
        return res.status(400).json({
          success: false,
          message: 'You\'re already subscribed! 🎉',
        });
      }
      // Reactivate
      existing.active = true;
      await existing.save();
      return res.status(200).json({
        success: true,
        message: 'Welcome back! Your subscription has been reactivated. 🚀',
      });
    }

    await Subscriber.create({ email });

    res.status(201).json({
      success: true,
      message: 'Successfully subscribed! Welcome to the coding_vieb community! 🎉',
    });
  } catch (error) {
    next(error);
  }
};
