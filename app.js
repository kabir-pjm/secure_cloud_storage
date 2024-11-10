const express = require('express');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');
const cors = require('cors');  // Import the CORS package
const authRoute = require('./src/routes/auth');  // Import auth route
const dataRoute = require('./src/routes/data');  // Import data route
const AWS = require('aws-sdk');

// Load environment variables
dotenv.config();

// Initialize AWS S3
AWS.config.update({
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  region: process.env.AWS_REGION,
});

const s3 = new AWS.S3();
const app = express();
const port = 3000;

// Middleware to parse JSON request bodies
app.use(bodyParser.json());

// Enable CORS for all routes
app.use(cors({
  origin: 'http://localhost:5500',  // Allow only this frontend URL
}));

// Use the auth route under /auth
app.use('/auth', authRoute);

// Use the data route under /data
app.use('/data', dataRoute);

// Global error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something went wrong!');
});

// Start the server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
