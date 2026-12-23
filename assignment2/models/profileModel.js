const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, '..', 'data', 'profiles.json');

function readProfiles() {
  const rawData = fs.readFileSync(DATA_FILE, 'utf-8');
  return JSON.parse(rawData);
}

function writeProfiles(profiles) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(profiles, null, 2), 'utf-8');
}

function getAllProfiles() {
  return readProfiles();
}

function getProfileById(id) {
  const profiles = readProfiles();
  return profiles.find((profile) => profile.id === id) || null;
}

function createProfile({ name, email, professionalTitle, biography, skills = [] }) {
  const profiles = readProfiles();
  const nextId = profiles.length > 0 ? Math.max(...profiles.map((p) => p.id)) + 1 : 1;

  const newProfile = {
    id: nextId,
    name: name.trim(),
    email: email.trim().toLowerCase(),
    professionalTitle: professionalTitle.trim(),
    biography: biography.trim(),
    skills: Array.isArray(skills) ? skills.map((s) => s.trim()) : [],
  };

  profiles.push(newProfile);
  writeProfiles(profiles);
  return newProfile;
}

function updateProfile(id, { name, email, professionalTitle, biography, skills }) {
  const profiles = readProfiles();
  const index = profiles.findIndex((profile) => profile.id === id);

  if (index === -1) {
    return null;
  }

  const updatedProfile = {
    ...profiles[index],
    name: name.trim(),
    email: email.trim().toLowerCase(),
    professionalTitle: professionalTitle.trim(),
    biography: biography.trim(),
    skills: Array.isArray(skills) ? skills.map((s) => s.trim()) : profiles[index].skills || [],
  };

  profiles[index] = updatedProfile;
  writeProfiles(profiles);
  return updatedProfile;
}

function deleteProfile(id) {
  const profiles = readProfiles();
  const index = profiles.findIndex((profile) => profile.id === id);

  if (index === -1) {
    return null;
  }

  const [deletedProfile] = profiles.splice(index, 1);
  writeProfiles(profiles);
  return deletedProfile;
}

module.exports = {
  getAllProfiles,
  getProfileById,
  createProfile,
  updateProfile,
  deleteProfile,
};
