/**
 * Task 3: Custom Request Logger Middleware
 * 
 * Purpose:
 * Intercepts every incoming HTTP request and logs method, path, and ISO timestamp.
 * Format requirement: [METHOD] [PATH] [TIMESTAMP]
 * Example: [GET] /api/v1/appointments [2026-08-20T10:15:20.000Z]
 * 
 * Viva explanation:
 * - 'req': Represents the HTTP request object containing method, url/path, headers, and body.
 * - 'res': Represents the HTTP response object.
 * - 'next': A callback function that passes control to the next middleware in the Express request-response pipeline.
 */
const requestLogger = (req, res, next) => {
  const method = req.method;
  const path = req.originalUrl || req.url;
  const timestamp = new Date().toISOString();

  // Log in the exact required format
  console.log(`[${method}] ${path} [${timestamp}]`);

  // Continue to the next middleware or route handler
  next();
};

module.exports = requestLogger;
