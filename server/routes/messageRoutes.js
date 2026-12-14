const express = require('express');
const router = express.Router();
const { getMessages, sendMessage, markAsRead, getMessageStats } = require('../controllers/messageController');

router.get('/stats', getMessageStats);

router.get('/', getMessages);

router.post('/', sendMessage);

router.put('/:id/read', markAsRead);

module.exports = router;
