const express = require('express');
const pillarController = require('../controllers/pillarController');
const router = express.Router();

router.post('/', pillarController.createPillar);
router.get('/:studentId', pillarController.getPillarsByStudent);

module.exports = router;
