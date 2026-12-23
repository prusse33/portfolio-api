const Profile = require('../models/profileModel');

const notFound = (res) => res.status(404).json({ error: 'Profile not found' });

exports.getAll = (req, res) => res.json(Profile.findAll());

exports.getOne = (req, res) => {
  const profile = Profile.findById(Number(req.params.id));
  if (!profile) return notFound(res);
  res.json(profile);
};

exports.create = (req, res) => res.status(201).json(Profile.create(req.body));

exports.update = (req, res) => {
  const profile = Profile.update(Number(req.params.id), req.body);
  if (!profile) return notFound(res);
  res.json(profile);
};

exports.remove = (req, res) => {
  if (!Profile.remove(Number(req.params.id))) return notFound(res);
  res.json({ message: 'Profile deleted' });
};
