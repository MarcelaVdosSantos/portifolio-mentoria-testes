const express = require('express');
const goalController = require('../controllers/goalController');
const router = express.Router();

router.post('/', goalController.createGoal);
router.get('/:studentId', goalController.getGoalsByStudent);

module.exports = router;
