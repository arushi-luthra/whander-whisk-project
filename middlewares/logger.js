// // Logger Middleware to log details of each request
// const logger = (req, res, next) => {
//     const method = req.method // Get the HTTP method (GET, POST, etc.)
//     const url = req.originalUrl // Get the full requested URL
//     const ip = req.ip // Get the client's IP address
//     const timestamp = new Date().toISOString() // Get the timestamp for the request

//     // Log request details in a structured format
//     console.log(`[${timestamp}] ${method} ${url} - IP: ${ip}`)

//     next() // Call next middleware or route handler
// }

// module.exports = logger


const { createLogger, format, transports } = require('winston');

const logger = createLogger({
  level: 'info', // Default log level
  format: format.combine(
    format.timestamp(),
    format.printf(({ timestamp, level, message }) => {
      return `[${timestamp}] ${level.toUpperCase()}: ${message}`;
    })
  ),
  transports: [
    new transports.Console(), // Logs to console
    new transports.File({ filename: 'logs/error.log', level: 'error' }), // Error logs
    new transports.File({ filename: 'logs/combined.log' }) // All logs
  ]
});

module.exports = logger;
