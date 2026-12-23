const express = require('express');
const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');
const profileRoutes = require('./routes/profileRoutes');

const app = express();

app.use(logger);
app.use(express.json());
app.use('/api/profiles', profileRoutes);
app.use((req, res) => res.status(404).json({ error: 'Route not found' }));
app.use(errorHandler);

app.listen(3000, () => console.log('Server: http://localhost:3000'));
