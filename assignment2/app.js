const express = require('express');
const requestLogger = require('./middleware/logger');
const profileRoutes = require('./routes/profileRoutes');
const skillRoutes = require('./routes/skillRoutes');
const notFoundHandler = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

// Custom request logging & built-in JSON body parser middleware
app.use(requestLogger);
app.use(express.json());

// Root info endpoint
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Personal Portfolio Management System API',
    author: 'Azamat Mustafin',
    endpoints: {
      profiles: '/api/profiles',
      skills: '/api/skills',
    },
  });
});

// Modular API routes
app.use('/api/profiles', profileRoutes);
app.use('/api/skills', skillRoutes);

// Handle unknown routes (404 Not Found)
app.use(notFoundHandler);

// Centralized error-handling middleware (400 / 404 / 500)
app.use(errorHandler);

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
}

module.exports = app;
