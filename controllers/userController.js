const User = require('../models/User');

// Get User Profile
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Update User Profile
exports.updateProfile = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const user = await User.findById(req.userId);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (name) user.name = name;
    if (email) {
      const existingUser = await User.findOne({ email });
      if (existingUser && existingUser._id.toString() !== req.userId) {
        return res.status(400).json({ message: 'Email already in use' });
      }
      user.email = email;
    }
    if (password) {
      if (password.length < 6) {
        return res.status(400).json({ message: 'Password must be at least 6 characters' });
      }
      user.password = password;
    }

    await user.save();

    res.json({
      message: 'Profile updated successfully',
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Mark Lesson as Completed
exports.completeLesson = async (req, res) => {
  try {
    const { lessonId } = req.body;
    const user = await User.findById(req.userId);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Check if already completed
    const alreadyCompleted = user.lessonsCompleted.some(
      lesson => lesson.lessonId.toString() === lessonId
    );

    if (!alreadyCompleted) {
      user.lessonsCompleted.push({ lessonId });
      await user.save();
    }

    res.json({ message: 'Lesson marked as completed' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get User Stats
exports.getStats = async (req, res) => {
  try {
    const user = await User.findById(req.userId).populate('lessonsCompleted.lessonId');
    
    const totalLessons = await require('../models/Lesson').countDocuments();
    const completedLessons = user.lessonsCompleted.length;

    res.json({
      totalCourses: 4, // HTML, CSS, JavaScript, Aptitude
      lessonsCompleted: completedLessons,
      totalLessons: totalLessons
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

