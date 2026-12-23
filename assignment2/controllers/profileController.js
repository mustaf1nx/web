const profileModel = require('../models/profileModel');

function parsePositiveId(rawId) {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) {
    const err = new Error(`Invalid profile ID "${rawId}". ID must be a positive integer.`);
    err.statusCode = 400;
    throw err;
  }
  return id;
}

function getAllProfiles(req, res, next) {
  try {
    const profiles = profileModel.getAllProfiles();
    return res.status(200).json({
      success: true,
      count: profiles.length,
      data: profiles,
    });
  } catch (err) {
    return next(err);
  }
}

function getProfileById(req, res, next) {
  try {
    const id = parsePositiveId(req.params.id);
    const profile = profileModel.getProfileById(id);

    if (!profile) {
      const err = new Error(`Profile with ID ${id} was not found.`);
      err.statusCode = 404;
      return next(err);
    }

    return res.status(200).json({
      success: true,
      data: profile,
    });
  } catch (err) {
    return next(err);
  }
}

function createProfile(req, res, next) {
  try {
    const createdProfile = profileModel.createProfile(req.body);
    return res.status(201).json({
      success: true,
      message: 'Profile created successfully.',
      data: createdProfile,
    });
  } catch (err) {
    return next(err);
  }
}

function updateProfile(req, res, next) {
  try {
    const id = parsePositiveId(req.params.id);
    const updatedProfile = profileModel.updateProfile(id, req.body);

    if (!updatedProfile) {
      const err = new Error(`Profile with ID ${id} was not found.`);
      err.statusCode = 404;
      return next(err);
    }

    return res.status(200).json({
      success: true,
      message: 'Profile updated successfully.',
      data: updatedProfile,
    });
  } catch (err) {
    return next(err);
  }
}

function deleteProfile(req, res, next) {
  try {
    const id = parsePositiveId(req.params.id);
    const deletedProfile = profileModel.deleteProfile(id);

    if (!deletedProfile) {
      const err = new Error(`Profile with ID ${id} was not found.`);
      err.statusCode = 404;
      return next(err);
    }

    return res.status(200).json({
      success: true,
      message: 'Profile deleted successfully.',
      data: deletedProfile,
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  getAllProfiles,
  getProfileById,
  createProfile,
  updateProfile,
  deleteProfile,
};
