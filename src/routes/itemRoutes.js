const express = require('express');
const itemController = require('../controllers/itemController');
const router = express.Router();

router.post('/', itemController.createItem);
router.get('/:goalId', itemController.getItemsByGoal);

module.exports = router;
