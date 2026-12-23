function errorHandler(err, req, res, next) {
  // Handle malformed JSON bodies produced by express.json()
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      success: false,
      error: {
        status: 400,
        message: 'Invalid JSON syntax in request body.',
      },
    });
  }

  const statusCode = err.statusCode || 500;

  if (statusCode >= 500) {
    console.error('[Server Error]', err);
  }

  const responseBody = {
    success: false,
    error: {
      status: statusCode,
      message: statusCode >= 500 ? 'Internal Server Error' : err.message,
    },
  };

  if (Array.isArray(err.details) && err.details.length > 0) {
    responseBody.error.details = err.details;
  }

  return res.status(statusCode).json(responseBody);
}

module.exports = errorHandler;
