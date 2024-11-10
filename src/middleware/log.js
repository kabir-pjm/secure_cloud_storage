const fs = require('fs');
const path = require('path');

// Resolve the path relative to the root directory
const logFilePath = path.join(__dirname, '..', '..', 'audit.log');

const logAction = (action) => {
    console.log('Logging action:', action);  // Check if this prints when a log is triggered
    const logEntry = `${new Date().toISOString()} - ${action}\n`;
    fs.appendFileSync(logFilePath, logEntry);
  };
  

module.exports = logAction;
