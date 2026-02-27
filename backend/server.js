const dotenv = require('dotenv');
dotenv.config();

const express = require('express');
const cors = require('cors');
const connectMongoDB = require('./config/mongodb');
require('./config/postgres');

// Route imports
const assignmentRoutes = require('./routes/assignmentRoutes');
const queryRoutes      = require('./routes/queryRoutes');
const hintRoutes       = require('./routes/hintRoutes');
const authRoutes       = require('./routes/authRoutes');

const app = express();

app.use(cors());
app.use(express.json());

connectMongoDB();

// Routes
app.use('/api/assignments', assignmentRoutes);
app.use('/api/query',       queryRoutes);
app.use('/api/hint',        hintRoutes);
app.use('/api/auth',        authRoutes);

// Health check
app.get('/', (req, res) => {
  res.json({ message: 'CipherSQLStudio API is running' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
