const express = require('express');
const actionController = require('../controllers/actionController');
const router = express.Router();

router.post('/', actionController.createAction);
router.get('/:itemId', actionController.getActionsByItem);

module.exports = router;
