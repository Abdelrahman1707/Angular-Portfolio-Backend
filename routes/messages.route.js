const express = require('express');
const router = express.Router();
const { createMessage, getAllMessages, deleteMessageById } = require('../controller/messages.controller');

router.post('/', createMessage);
router.get('/', getAllMessages);
router.delete('/delete/:id', deleteMessageById);

module.exports = router;
