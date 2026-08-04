const db = require('../models/database');

exports.createPillar = ({ studentId, name }) => {
  const pillar = {
    id: String(db.pillars.length + 1),
    studentId,
    name,
    createdAt: new Date().toISOString()
  };
  db.pillars.push(pillar);
  return pillar;
};

exports.getPillarsByStudent = (studentId) =>
  db.pillars.filter((pillar) => pillar.studentId === studentId);
