const express = require('express');
const studentController = require('../controllers/studentController');
const router = express.Router();

router.post('/', studentController.createStudent);
router.get('/:id', studentController.getStudent);
router.get('/:id/progress', studentController.getStudentProgress);

module.exports = router;
