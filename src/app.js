const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const { apiLimiter, authLimiter } = require('./middlewares/rateLimiters');
const errorHandler = require('./middlewares/errorHandler');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./config/swagger');

const authRoutes = require('./routes/auth.routes');
const userRoutes = require('./routes/user.routes');

const app = express();

app.set('trust proxy', 1); // if behind reverse proxy (e.g., Cloudflare/NGINX)

app.use(helmet());
app.disable('x-powered-by');

app.use(cors({
  origin: process.env.CORS_ORIGIN?.split(',') || '*',
  credentials: true,
}));
app.use(express.json({ limit: '100kb' }));
app.use(morgan('combined'));

// Global rate limit (general API)
app.use('/api', apiLimiter);

// Swagger
if (process.env.NODE_ENV !== 'production') {
  app.get('/docs.json', (req, res) => {
    res.json(swaggerSpec);
  });
  app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
}

// Heath check
app.use('/api/health', (req, res) => {
  res.json({ message: 'Online' });
})

// Routes
app.use('/api/auth', authLimiter, authRoutes); // stricter limiter for auth
app.use('/api/users', userRoutes);

app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

// Centralized error handler
app.use(errorHandler);

module.exports = app;
