import Tutorial from '../models/Tutorial.js';

// @desc    Get all tutorials
// @route   GET /api/tutorials
export const getTutorials = async (req, res, next) => {
  try {
    const { category, difficulty, featured, search } = req.query;
    const filter = {};

    if (category) filter.category = category;
    if (difficulty) filter.difficulty = difficulty;
    if (featured) filter.featured = featured === 'true';
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } },
      ];
    }

    const tutorials = await Tutorial.find(filter).sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: tutorials.length,
      data: tutorials,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single tutorial
// @route   GET /api/tutorials/:id
export const getTutorial = async (req, res, next) => {
  try {
    const tutorial = await Tutorial.findById(req.params.id);
    if (!tutorial) {
      return res.status(404).json({ success: false, message: 'Tutorial not found' });
    }
    // Increment views
    tutorial.views += 1;
    await tutorial.save();

    res.status(200).json({ success: true, data: tutorial });
  } catch (error) {
    next(error);
  }
};

// @desc    Get tutorial categories (for filter)
// @route   GET /api/tutorials/categories
export const getCategories = async (req, res, next) => {
  try {
    const categories = await Tutorial.distinct('category');
    res.status(200).json({ success: true, data: categories });
  } catch (error) {
    next(error);
  }
};
