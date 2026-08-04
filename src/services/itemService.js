const db = require('../models/database');

const validStatuses = ['Não inicializado', 'Em andamento', 'Finalizado', 'Cancelado'];

exports.createItem = ({ studentId, goalId, name, startDate, endDate, status }) => {
  const item = {
    id: String(db.items.length + 1),
    studentId,
    goalId,
    name,
    startDate,
    endDate,
    status: validStatuses.includes(status) ? status : 'Não inicializado',
    order: db.items.filter((existing) => existing.goalId === goalId).length + 1,
    createdAt: new Date().toISOString()
  };
  db.items.push(item);
  return item;
};

exports.getItemsByGoal = (goalId) =>
  db.items
    .filter((item) => item.goalId === goalId)
    .sort((a, b) => a.order - b.order);
