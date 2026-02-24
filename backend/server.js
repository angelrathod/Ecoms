const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

const productRoute = require('./Router/product.route');

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/', productRoute);

// Start server
app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});
