require('dotenv').config();
const express = require('express');
const cors = require('cors');

const eventRoutes = require('./routes/events');
const purchaseRoutes = require('./routes/purchases');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());


app.use('/api/events', eventRoutes);
app.use('/api/purchases', purchaseRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'API is running', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`Event Tickets API running on port ${PORT}`);
});