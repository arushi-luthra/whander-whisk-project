// app.use((err, req, res, next) => {
//     console.error(err.stack);
//     res.status(500).json({ error: "Internal Server Error" });
//   });
  



// errorHandler.js - Centralized error handling middleware

const logger = require('./logger'); // Import logger for logging errors

// Custom error handler function
const errorHandler = (err, req, res, next) => {
    // Log the error
    logger.error(`Error: ${err.message} | Status: ${err.status || 500}`);

    let statusCode = err.status || 500;
    let message = err.message || "Internal Server Error";

    // Handle specific error types
    switch (err.type) {
        case "ROOM_NOT_AVAILABLE":
            statusCode = 400;
            message = "Room not available. Please choose a different date.";
            break;
        case "INVALID_REQUEST":
            statusCode = 400;
            message = "Invalid request. Please check your input.";
            break;
        case "AUTHORIZATION_ERROR":
            statusCode = 403;
            message = "Unauthorized access. Please log in.";
            break;
        case "NOT_FOUND":
            statusCode = 404;
            message = "Requested resource not found.";
            break;
        default:
            statusCode = statusCode || 500;
            message = message || "Something went wrong. Please try again.";
    }

    // Send error response
    res.status(statusCode).json({ error: message });
};

// Export the error handler
module.exports = errorHandler;
