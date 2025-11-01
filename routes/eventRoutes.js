const express = require("express");
const router = express.Router();
const { createEvent, getAllEvent, getEventById, updateEventById, deleteEventById } = require('../controllers/eventController');
const { protect, isAdmin } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.post('/create', protect, isAdmin, upload, createEvent);
router.get('/all', getAllEvent);
router.get('/:id', protect, getEventById);
router.put('/update/:id', protect, isAdmin, upload, updateEventById);
router.delete('/delete/:id', protect, isAdmin, deleteEventById);

module.exports = router;