import Project from '../models/Project.js';

// @desc    Get all projects
// @route   GET /api/projects
export const getProjects = async (req, res, next) => {
  try {
    const { featured, category } = req.query;
    const filter = {};

    if (featured) filter.featured = featured === 'true';
    if (category) filter.category = category;

    const projects = await Project.find(filter).sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: projects.length,
      data: projects,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single project
// @route   GET /api/projects/:id
export const getProject = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }
    res.status(200).json({ success: true, data: project });
  } catch (error) {
    next(error);
  }
};
