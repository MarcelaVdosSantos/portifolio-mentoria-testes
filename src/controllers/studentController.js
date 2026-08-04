const studentService = require('../services/studentService');

exports.createStudent = (req, res) => {
  const { name, email } = req.body;
  const userId = req.user.id;
  const student = studentService.createStudent({ name, email, userId });
  res.status(201).json(student);
};

exports.getStudent = (req, res) => {
  const { id } = req.params;
  const student = studentService.getStudentById(id);
  if (!student) {
    return res.status(404).json({ error: 'Aluno não encontrado' });
  }
  res.json(student);
};

exports.getStudentProgress = (req, res) => {
  const { id } = req.params;
  const progress = studentService.getStudentProgress(id);
  if (!progress) {
    return res.status(404).json({ error: 'Aluno não encontrado' });
  }
  res.json(progress);
};
