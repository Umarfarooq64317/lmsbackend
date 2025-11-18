const Course = require('../models/Course');
const Lesson = require('../models/Lesson');

// Get All Courses
exports.getAllCourses = async (req, res) => {
  try {
    const courses = await Course.find().populate('lessons').sort({ createdAt: 1 });
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get Course by Slug
exports.getCourseBySlug = async (req, res) => {
  try {
    const course = await Course.findOne({ slug: req.params.slug })
      .populate({
        path: 'lessons',
        options: { sort: { order: 1 } }
      });

    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    res.json(course);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

