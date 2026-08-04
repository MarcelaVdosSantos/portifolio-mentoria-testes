const actionService = require('../services/actionService');

exports.createAction = (req, res) => {
  const { studentId, itemId, description, status } = req.body;
  const action = actionService.createAction({ studentId, itemId, description, status });
  res.status(201).json(action);
};

exports.getActionsByItem = (req, res) => {
  const { itemId } = req.params;
  const actions = actionService.getActionsByItem(itemId);
  res.json(actions);
};
