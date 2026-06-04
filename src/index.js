const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

// Routes
const petRoutes = require('./routes/pets');
const userRoutes = require('./routes/users');
const authRoutes = require('./routes/auth');
const medicalRecordsRoutes = require('./routes/medicalRecords');
const servicesRoutes = require('./routes/services');
const appointmentsRoutes = require('./routes/appointments');
const { errorHandler } = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/pets', petRoutes);
app.use('/api/users', userRoutes);
app.use('/api/medical-records', medicalRecordsRoutes);
app.use('/api/services', servicesRoutes);
app.use('/api/appointments', appointmentsRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    version: '2.0.0'
  });
});

// API documentation endpoint
app.get('/api/docs', (req, res) => {
  res.status(200).json({
    version: '2.0.0',
    description: 'Pet Mini API - Full featured pet management system',
    endpoints: {
      auth: {
        login: 'POST /api/auth/login',
        register: 'POST /api/auth/register',
        refreshToken: 'POST /api/auth/refresh'
      },
      pets: {
        getAll: 'GET /api/pets',
        getById: 'GET /api/pets/:id',
        getByOwner: 'GET /api/pets/owner/:owner_id',
        create: 'POST /api/pets',
        update: 'PUT /api/pets/:id',
        delete: 'DELETE /api/pets/:id'
      },
      users: {
        getAll: 'GET /api/users',
        getById: 'GET /api/users/:id',
        getByEmail: 'GET /api/users/email/:email',
        create: 'POST /api/users',
        update: 'PUT /api/users/:id',
        delete: 'DELETE /api/users/:id'
      },
      medicalRecords: {
        getByPet: 'GET /api/medical-records/pet/:pet_id',
        getById: 'GET /api/medical-records/:id',
        create: 'POST /api/medical-records',
        update: 'PUT /api/medical-records/:id',
        delete: 'DELETE /api/medical-records/:id',
        requiresAuth: true
      },
      services: {
        getAll: 'GET /api/services',
        getById: 'GET /api/services/:id',
        create: 'POST /api/services',
        update: 'PUT /api/services/:id',
        delete: 'DELETE /api/services/:id'
      },
      appointments: {
        getAll: 'GET /api/appointments',
        getById: 'GET /api/appointments/:id',
        create: 'POST /api/appointments',
        update: 'PUT /api/appointments/:id',
        delete: 'DELETE /api/appointments/:id',
        requiresAuth: true,
        queryParams: {
          status: 'Filter by appointment status',
          user_id: 'Filter by user ID',
          pet_id: 'Filter by pet ID',
          limit: 'Pagination limit (default: 50)',
          offset: 'Pagination offset (default: 0)'
        }
      }
    }
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error handler
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  console.log(`🐾 Pet Mini API server running on port ${PORT}`);
  console.log(`📚 Documentation available at http://localhost:${PORT}/api/docs`);
  console.log(`🏥 Health check at http://localhost:${PORT}/api/health`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});

module.exports = app;
