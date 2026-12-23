const profiles = [];
let nextId = 1;

const pick = ({ name, email, title, biography }) => ({ name, email, title, biography });

exports.findAll = () => profiles;
exports.findById = (id) => profiles.find((p) => p.id === id);

exports.create = (data) => {
  const profile = { id: nextId++, ...pick(data) };
  profiles.push(profile);
  return profile;
};

exports.update = (id, data) => {
  const profile = exports.findById(id);
  if (profile) Object.assign(profile, pick(data));
  return profile;
};

exports.remove = (id) => {
  const index = profiles.findIndex((p) => p.id === id);
  if (index === -1) return false;
  profiles.splice(index, 1);
  return true;
};
