const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// API Routes (must come before static file serving)
app.use('/api/auth', require('./routes/auth'));
app.use('/api/users', require('./routes/users'));
app.use('/api/courses', require('./routes/courses'));
app.use('/api/lessons', require('./routes/lessons'));

// MongoDB Connection
mongoose.connect(process.env.const_uri || 'mongodb+srv://umarfarooq64317_db_user:Umarr808253@cluster3.c8t6o9q.mongodb.net/?appName=Cluster3', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB Connected'))
.catch(err => console.error('MongoDB Connection Error:', err));

// Serve frontend static files (CSS, JS, images)
app.use(express.static(path.join(__dirname, '../frontend')));

// Serve frontend pages
const frontendPath = path.join(__dirname, '../frontend/pages');

// Route handler function
const servePage = (pageName) => {
  return (req, res) => {
    res.sendFile(path.join(frontendPath, `${pageName}.html`));
  };
};

// Routes without .html extension
app.get('/', servePage('index'));
app.get('/login', servePage('login'));
app.get('/register', servePage('register'));
app.get('/dashboard', servePage('dashboard'));
app.get('/courses', servePage('courses'));
app.get('/course', servePage('course'));
app.get('/profile', servePage('profile'));
app.get('/about', servePage('about'));
app.get('/contact', servePage('contact'));

// Routes with .html extension (for compatibility)
app.get('/index.html', servePage('index'));
app.get('/login.html', servePage('login'));
app.get('/register.html', servePage('register'));
app.get('/dashboard.html', servePage('dashboard'));
app.get('/courses.html', servePage('courses'));
app.get('/course.html', servePage('course'));
app.get('/profile.html', servePage('profile'));
app.get('/about.html', servePage('about'));
app.get('/contact.html', servePage('contact'));

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

