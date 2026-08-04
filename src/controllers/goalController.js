const goalService = require('../services/goalService');

exports.createGoal = (req, res) => {
  const { studentId, pillarId, name, startDate, endDate, status } = req.body;
  const goal = goalService.createGoal({ studentId, pillarId, name, startDate, endDate, status });
  res.status(201).json(goal);
};

exports.getGoalsByStudent = (req, res) => {
  const { studentId } = req.params;
  const goals = goalService.getGoalsByStudent(studentId);
  res.json(goals);
};
