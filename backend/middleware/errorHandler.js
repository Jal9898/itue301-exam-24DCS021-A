/**
 * Task 3: Global Error-Handling Middleware
 * 
 * Purpose:
 * Catches any unhandled errors thrown during request processing and returns
 * a clean, structured JSON response rather than leaking raw stack traces to clients.
 * 
 * Viva explanation:
 * - In Express, an error-handling middleware is identified by having exactly 4 parameters: (err, req, res, next).
 * - It must be placed AFTER all route handlers and standard middleware in server.js.
 * - Prevents sensitive server/database implementation details from being exposed to attackers.
 */
const errorHandler = (err, req, res, next) => {
  // Determine HTTP status code (defaults to 500 Internal Server Error)
  const statusCode = err.statusCode || err.status || 500;
  const message = err.message || 'Internal Server Error';

  // Log error internally on the server console for debugging
  console.error(`[ERROR HANDLER] Status: ${statusCode} | Message: ${message}`);

  // Return clean, structured JSON format
  res.status(statusCode).json({
    success: false,
    message: message
  });
};

module.exports = errorHandler;
