const Lesson = require('../models/Lesson');
const Course = require('../models/Course');

// Get Lesson by Slug
exports.getLessonBySlug = async (req, res) => {
  try {
    const { courseSlug, lessonSlug } = req.params;
    
    const course = await Course.findOne({ slug: courseSlug });
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    const lesson = await Lesson.findOne({ 
      slug: lessonSlug, 
      courseId: course._id 
    });

    if (!lesson) {
      return res.status(404).json({ message: 'Lesson not found' });
    }

    // Get previous and next lessons
    const allLessons = await Lesson.find({ courseId: course._id })
      .sort({ order: 1 });

    const currentIndex = allLessons.findIndex(l => l._id.toString() === lesson._id.toString());
    const prevLesson = currentIndex > 0 ? allLessons[currentIndex - 1] : null;
    const nextLesson = currentIndex < allLessons.length - 1 ? allLessons[currentIndex + 1] : null;

    res.json({
      lesson,
      prevLesson: prevLesson ? { slug: prevLesson.slug, title: prevLesson.title } : null,
      nextLesson: nextLesson ? { slug: nextLesson.slug, title: nextLesson.title } : null
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

