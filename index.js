// index.js (updated)
const express = require('express');
const adminRoutes = require('./src/routes/adminRoutes');
const userRoutes = require('./src/routes/userRoutes');
const systemRoutes = require('./src/routes/systemRoutes'); 

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// --- API Routes ---
app.use('/api/admin', adminRoutes);
app.use('/api/users', userRoutes);
app.use('/api/system', systemRoutes); 

app.get('/', (req, res) => {
  res.send('Alerting & Notification Platform is running!');
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});