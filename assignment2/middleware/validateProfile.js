const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateProfile(req, res, next) {
  const body = req.body;
  const errors = [];

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    const err = new Error('Request body must be a valid JSON object.');
    err.statusCode = 400;
    return next(err);
  }

  const { name, email, professionalTitle, biography, skills } = body;

  if (typeof name !== 'string' || name.trim().length === 0) {
    errors.push('Field "name" is required and must be a non-empty string.');
  }

  if (typeof email !== 'string' || email.trim().length === 0) {
    errors.push('Field "email" is required and must be a non-empty string.');
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.push('Field "email" must be a valid email address.');
  }

  if (typeof professionalTitle !== 'string' || professionalTitle.trim().length === 0) {
    errors.push('Field "professionalTitle" is required and must be a non-empty string.');
  }

  if (typeof biography !== 'string' || biography.trim().length === 0) {
    errors.push('Field "biography" is required and must be a non-empty string.');
  }

  if (skills !== undefined) {
    const validSkillsArray =
      Array.isArray(skills) &&
      skills.every((item) => typeof item === 'string' && item.trim().length > 0);
    if (!validSkillsArray) {
      errors.push('Field "skills", when provided, must be an array of non-empty strings.');
    }
  }

  if (errors.length > 0) {
    const err = new Error('Validation failed for profile data.');
    err.statusCode = 400;
    err.details = errors;
    return next(err);
  }

  return next();
}

module.exports = validateProfile;
