import Contact from '../models/Contact.js';
import { validationResult } from 'express-validator';

// @desc    Submit contact form
// @route   POST /api/contact
export const submitContact = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { name, email, message } = req.body;

    const contact = await Contact.create({ name, email, message });

    res.status(201).json({
      success: true,
      message: 'Your message has been sent successfully! We\'ll get back to you soon.',
      data: { id: contact._id },
    });
  } catch (error) {
    next(error);
  }
};
