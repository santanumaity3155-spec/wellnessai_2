const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const connectDB = require('./src/config/database');
const errorHandler = require('./src/middleware/errorHandler');
const morgan = require("morgan")

// Route imports
const authRoutes = require('./src/routes/auth');
const chatRoutes = require('./src/routes/chat');
const emergencyRoutes = require('./src/routes/emergency');
const hospitalRoutes = require('./src/routes/hospital');
const userRoutes = require('./src/routes/users');
const pharmacyRoutes = require('./src/routes/pharmacy');
const meditronRoutes = require('./src/routes/meditron');

const app = express();
const PORT = process.env.PORT || 5000;

// Security middleware
app.use(helmet());
app.use(morgan("tiny"));
app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use('/api/', limiter);

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/emergency', emergencyRoutes);
app.use('/api/hospitals', hospitalRoutes);
app.use('/api/users', userRoutes);
app.use('/api/pharmacies', pharmacyRoutes);
app.use('/api', meditronRoutes);

// Handle 404 for unmatched routes
app.use((req, res, next) => {
  res.status(404).json({ success: false, message: 'API endpoint not found' });
});

// Error handling
app.use(errorHandler);

// Database connection
connectDB();

app.listen(PORT, () => {
  console.log(`WellnessAI Node Server running on port ${PORT}`);
});