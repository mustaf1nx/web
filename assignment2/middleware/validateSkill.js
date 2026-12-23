const ALLOWED_LEVELS = ['Beginner', 'Intermediate', 'Advanced', 'Expert'];

function validateSkill(req, res, next) {
  const body = req.body;
  const errors = [];

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    const err = new Error('Request body must be a valid JSON object.');
    err.statusCode = 400;
    return next(err);
  }

  const { name, level, category, profileId } = body;

  if (typeof name !== 'string' || name.trim().length === 0) {
    errors.push('Field "name" is required and must be a non-empty string.');
  }

  if (typeof level !== 'string' || level.trim().length === 0) {
    errors.push('Field "level" is required and must be a non-empty string.');
  } else if (!ALLOWED_LEVELS.includes(level.trim())) {
    errors.push(`Field "level" must be one of: ${ALLOWED_LEVELS.join(', ')}.`);
  }

  if (typeof category !== 'string' || category.trim().length === 0) {
    errors.push('Field "category" is required and must be a non-empty string.');
  }

  if (profileId !== undefined && profileId !== null) {
    if (!Number.isInteger(profileId) || profileId <= 0) {
      errors.push('Field "profileId", when provided, must be a positive integer.');
    }
  }

  if (errors.length > 0) {
    const err = new Error('Validation failed for skill data.');
    err.statusCode = 400;
    err.details = errors;
    return next(err);
  }

  return next();
}

module.exports = validateSkill;
