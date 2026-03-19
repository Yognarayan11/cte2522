const express = require('express');
const cors = require('cors');
const productRoutes = require('./routes/productRoutes');
const errorHandler = require('./middlewares/errorHandler');

const app = express();
app.use(cors());
app.use(express.json());

// Mount product routes
app.use('/api/v1/products', productRoutes);

// Global error handler (keep last)
app.use(errorHandler);

module.exports = app;