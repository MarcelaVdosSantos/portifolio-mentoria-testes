const pillarService = require('../services/pillarService');

exports.createPillar = (req, res) => {
  const { studentId, name } = req.body;
  const pillar = pillarService.createPillar({ studentId, name });
  res.status(201).json(pillar);
};

exports.getPillarsByStudent = (req, res) => {
  const { studentId } = req.params;
  const pillars = pillarService.getPillarsByStudent(studentId);
  res.json(pillars);
};
