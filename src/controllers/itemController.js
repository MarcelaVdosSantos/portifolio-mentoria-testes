const itemService = require('../services/itemService');

exports.createItem = (req, res) => {
  const { studentId, goalId, name, startDate, endDate, status } = req.body;
  const item = itemService.createItem({ studentId, goalId, name, startDate, endDate, status });
  res.status(201).json(item);
};

exports.getItemsByGoal = (req, res) => {
  const { goalId } = req.params;
  const items = itemService.getItemsByGoal(goalId);
  res.json(items);
};
