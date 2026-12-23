const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, '..', 'data', 'skills.json');

function readSkills() {
  const rawData = fs.readFileSync(DATA_FILE, 'utf-8');
  return JSON.parse(rawData);
}

function writeSkills(skills) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(skills, null, 2), 'utf-8');
}

function getAllSkills(profileId) {
  const skills = readSkills();
  if (profileId !== undefined) {
    return skills.filter((skill) => skill.profileId === profileId);
  }
  return skills;
}

function getSkillById(id) {
  const skills = readSkills();
  return skills.find((skill) => skill.id === id) || null;
}

function createSkill({ profileId = null, name, level, category }) {
  const skills = readSkills();
  const nextId = skills.length > 0 ? Math.max(...skills.map((s) => s.id)) + 1 : 1;

  const newSkill = {
    id: nextId,
    profileId,
    name: name.trim(),
    level: level.trim(),
    category: category.trim(),
  };

  skills.push(newSkill);
  writeSkills(skills);
  return newSkill;
}

function updateSkill(id, { profileId, name, level, category }) {
  const skills = readSkills();
  const index = skills.findIndex((skill) => skill.id === id);

  if (index === -1) {
    return null;
  }

  const updatedSkill = {
    ...skills[index],
    profileId: profileId !== undefined ? profileId : skills[index].profileId,
    name: name.trim(),
    level: level.trim(),
    category: category.trim(),
  };

  skills[index] = updatedSkill;
  writeSkills(skills);
  return updatedSkill;
}

function deleteSkill(id) {
  const skills = readSkills();
  const index = skills.findIndex((skill) => skill.id === id);

  if (index === -1) {
    return null;
  }

  const [deletedSkill] = skills.splice(index, 1);
  writeSkills(skills);
  return deletedSkill;
}

module.exports = {
  getAllSkills,
  getSkillById,
  createSkill,
  updateSkill,
  deleteSkill,
};
