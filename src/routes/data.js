const express = require('express');
const multer = require('multer');
const AWS = require('aws-sdk');
const { encryptData } = require('../utils/encryption');
const authenticateToken = require('../middleware/auth');
const authorizeRole = require('../middleware/role');
const logAction = require('../middleware/log');

const router = express.Router();

// Initialize S3
const s3 = new AWS.S3();

// Multer setup for file upload
const upload = multer({ storage: multer.memoryStorage() });

// Admin data route with logging
router.get('/admin-data', authenticateToken, authorizeRole('admin'), (req, res) => {
  logAction(`User ${req.user.username} accessed admin data`); // Log action

  res.json({ message: 'This is admin-only data!' }); // Send response
});

// File upload route with encryption and S3 upload
router.post('/upload', authenticateToken, upload.single('file'), async (req, res) => {
  try {
    const encryptedData = encryptData(req.file.buffer.toString('utf8')); // Encrypt the file data

    const params = {
      Bucket: process.env.S3_BUCKET_NAME,
      Key: req.file.originalname,
      Body: encryptedData,
      ContentType: req.file.mimetype,
      ACL: 'private',
    };

    const uploadResult = await s3.upload(params).promise(); // Upload to S3
    res.json({ message: 'File uploaded successfully', data: uploadResult });
  } catch (error) {
    res.status(500).json({ error: 'Error uploading file to S3' });
  }
});

module.exports = router;
