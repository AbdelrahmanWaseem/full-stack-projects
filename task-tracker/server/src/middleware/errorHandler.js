/**
 * Catches requests that didn't match any route (404).
 */
export function notFoundHandler(req, res, _next) {
  res.status(404).json({
    error: `Route not found: ${req.method} ${req.originalUrl}`,
  });
}

/**
 * Centralized Express error handler (note the 4 parameters!).
 * Express automatically routes errors passed to next(error) here.
 */
export function errorHandler(err, _req, res, _next) {
  // Mongoose validation error (e.g., title too long or missing)
  if (err.name === 'ValidationError') {
    const message = Object.values(err.errors)
      .map((item) => item.message)
      .join(', ');
    return res.status(400).json({ error: message });
  }

  // Mongoose invalid ObjectId error
  if (err.name === 'CastError') {
    return res.status(400).json({ error: 'Invalid ID format' });
  }

  // Invalid JSON body sent by client
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON in request body' });
  }

  console.error('Unhandled server error:', err);
  res.status(err.statusCode || 500).json({
    error: err.message || 'Internal server error',
  });
}
