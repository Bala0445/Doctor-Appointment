const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
const authRoutes = require('./routes/auth.js');
const doctorRoutes = require('./routes/doctor.js') ;
const path = require('path');

dotenv.config();

const app = express();

app.use("/images", express.static(path.join(__dirname, "public/images")));

app.use(cors());
app.use(express.json());

// ✅ Add a simple root route so Render’s health check succeeds
app.get('/', (req, res) => {
  res.send('Server is running successfully ✅');
});

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.log(err));

app.use('/api/auth', authRoutes);
app.use('/api/doctors', doctorRoutes);

// ✅ Only ONE app.listen — using Render’s dynamic port
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));