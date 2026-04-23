import express from 'express';
import { getTutorials, getTutorial, getCategories } from '../controllers/tutorialController.js';

const router = express.Router();

router.get('/categories', getCategories);
router.get('/:id', getTutorial);
router.get('/', getTutorials);

export default router;
