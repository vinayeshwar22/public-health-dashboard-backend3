const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const diseaseRoutes = require('./routes/diseaseRoutes');
const vaccinationRoutes = require('./routes/vaccinationRoutes');
const hospitalRoutes = require('./routes/hospitalRoutes');
const fetchAndStoreData = require('./services/dataIngestion');

dotenv.config();

const app = express();

// Connect Database
connectDB();
setInterval(() => {
  fetchAndStoreData();
}, 3600000); // every 1 hour
// Middleware
app.use(cors());
app.use(express.json());

// Test Route
app.get('/', (req, res) => {
  res.send('API is running...');
});

// Port
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

app.use('/api/auth', authRoutes);
app.use('/api/disease', diseaseRoutes);
app.use('/api/vaccination', vaccinationRoutes);
app.use('/api/hospital', hospitalRoutes);
fetchAndStoreData();