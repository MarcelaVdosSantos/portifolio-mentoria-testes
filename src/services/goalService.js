const db = require('../models/database');

const validStatuses = ['Não inicializado', 'Em andamento', 'Finalizado', 'Cancelado'];

exports.createGoal = ({ studentId, pillarId, name, startDate, endDate, status }) => {
  const goal = {
    id: String(db.goals.length + 1),
    studentId,
    pillarId,
    name,
    startDate,
    endDate,
    status: validStatuses.includes(status) ? status : 'Não inicializado',
    createdAt: new Date().toISOString()
  };
  db.goals.push(goal);
  return goal;
};

exports.getGoalsByStudent = (studentId) =>
  db.goals.filter((goal) => goal.studentId === studentId);
