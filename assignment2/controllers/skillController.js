const skillModel = require('../models/skillModel');

function parsePositiveId(rawId, label = 'skill ID') {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) {
    const err = new Error(`Invalid ${label} "${rawId}". Must be a positive integer.`);
    err.statusCode = 400;
    throw err;
  }
  return id;
}

function getAllSkills(req, res, next) {
  try {
    let profileId;
    if (req.query.profileId !== undefined) {
      profileId = parsePositiveId(req.query.profileId, 'profileId query parameter');
    }

    const skills = skillModel.getAllSkills(profileId);
    return res.status(200).json({
      success: true,
      count: skills.length,
      data: skills,
    });
  } catch (err) {
    return next(err);
  }
}

function getSkillById(req, res, next) {
  try {
    const id = parsePositiveId(req.params.id);
    const skill = skillModel.getSkillById(id);

    if (!skill) {
      const err = new Error(`Skill with ID ${id} was not found.`);
      err.statusCode = 404;
      return next(err);
    }

    return res.status(200).json({
      success: true,
      data: skill,
    });
  } catch (err) {
    return next(err);
  }
}

function createSkill(req, res, next) {
  try {
    const createdSkill = skillModel.createSkill(req.body);
    return res.status(201).json({
      success: true,
      message: 'Skill created successfully.',
      data: createdSkill,
    });
  } catch (err) {
    return next(err);
  }
}

function updateSkill(req, res, next) {
  try {
    const id = parsePositiveId(req.params.id);
    const updatedSkill = skillModel.updateSkill(id, req.body);

    if (!updatedSkill) {
      const err = new Error(`Skill with ID ${id} was not found.`);
      err.statusCode = 404;
      return next(err);
    }

    return res.status(200).json({
      success: true,
      message: 'Skill updated successfully.',
      data: updatedSkill,
    });
  } catch (err) {
    return next(err);
  }
}

function deleteSkill(req, res, next) {
  try {
    const id = parsePositiveId(req.params.id);
    const deletedSkill = skillModel.deleteSkill(id);

    if (!deletedSkill) {
      const err = new Error(`Skill with ID ${id} was not found.`);
      err.statusCode = 404;
      return next(err);
    }

    return res.status(200).json({
      success: true,
      message: 'Skill deleted successfully.',
      data: deletedSkill,
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  getAllSkills,
  getSkillById,
  createSkill,
  updateSkill,
  deleteSkill,
};
