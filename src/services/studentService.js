const db = require('../models/database');

exports.createStudent = ({ name, email, userId }) => {
  const student = {
    id: String(db.students.length + 1),
    userId,
    name,
    email,
    createdAt: new Date().toISOString()
  };
  db.students.push(student);
  return student;
};

exports.getStudentById = (id) => db.students.find((student) => student.id === id);

exports.getStudentProgress = (studentId) => {
  const student = db.students.find((s) => s.id === studentId);
  if (!student) return null;

  const studentPillars = db.pillars.filter((pillar) => pillar.studentId === studentId);
  const studentGoals = db.goals.filter((goal) => goal.studentId === studentId);
  const studentItems = db.items.filter((item) => item.studentId === studentId);
  const studentActions = db.actions.filter((action) => action.studentId === studentId);

  const completedItems = studentItems.filter((item) => item.status === 'Finalizado').length;
  const totalItems = studentItems.length;

  const completedGoals = studentGoals.filter((goal) => goal.status === 'Finalizado').length;
  const totalGoals = studentGoals.length;

  return {
    student,
    pillars: studentPillars,
    goals: studentGoals,
    items: studentItems,
    actions: studentActions,
    progress: {
      itemsProgress: totalItems === 0 ? 0 : Math.round((completedItems / totalItems) * 100),
      goalsProgress: totalGoals === 0 ? 0 : Math.round((completedGoals / totalGoals) * 100)
    }
  };
};
