const db = require('../models/database');

const validStatuses = ['Não inicializado', 'Concluído'];

exports.createAction = ({ studentId, itemId, description, status }) => {
  const action = {
    id: String(db.actions.length + 1),
    studentId,
    itemId,
    description,
    status: validStatuses.includes(status) ? status : 'Não inicializado',
    createdAt: new Date().toISOString()
  };
  db.actions.push(action);
  return action;
};

exports.getActionsByItem = (itemId) =>
  db.actions.filter((action) => action.itemId === itemId);
