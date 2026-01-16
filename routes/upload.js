const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');

// Simulated file uploads (in production, use multer or similar)
let uploadedFiles = [];

// POST upload file (simulation)
router.post('/', (req, res) => {
  const { filename, filesize, filetype } = req.body;
  
  if (!filename) {
    return res.status(400).json({
      success: false,
      error: 'Filename is required'
    });
  }
  
  const fileRecord = {
    id: uuidv4(),
    filename,
    filesize: filesize || 0,
    filetype: filetype || 'unknown',
    uploadedAt: new Date().toISOString()
  };
  
  uploadedFiles.push(fileRecord);
  
  res.status(201).json({
    success: true,
    message: 'File uploaded successfully',
    data: fileRecord
  });
});

// GET all uploaded files
router.get('/', (req, res) => {
  res.json({
    success: true,
    count: uploadedFiles.length,
    data: uploadedFiles
  });
});

// GET file by ID
router.get('/:id', (req, res) => {
  const file = uploadedFiles.find(f => f.id === req.params.id);
  
  if (!file) {
    return res.status(404).json({
      success: false,
      error: 'File not found'
    });
  }
  
  res.json({
    success: true,
    data: file
  });
});

// DELETE file
router.delete('/:id', (req, res) => {
  const fileIndex = uploadedFiles.findIndex(f => f.id === req.params.id);
  
  if (fileIndex === -1) {
    return res.status(404).json({
      success: false,
      error: 'File not found'
    });
  }
  
  const deletedFile = uploadedFiles.splice(fileIndex, 1);
  
  res.json({
    success: true,
    message: 'File deleted successfully',
    data: deletedFile[0]
  });
});

module.exports = router;
