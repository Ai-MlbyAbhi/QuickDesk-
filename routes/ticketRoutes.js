const express = require('express');
const {
  createTicket,
  getTickets,
  getTicketById,
  updateTicket,
  deleteTicket,
  addComment,
} = require('../controllers/ticketController');
const { protect, agent, admin } = require('../middleware/authMiddleware');
const multer = require('multer');

const router = express.Router();

// Multer configuration for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  },
});

const upload = multer({ storage: storage });

// All routes are protected
router.route('/')
  .post(protect, upload.single('attachment'), createTicket)
  .get(protect, getTickets);

router.route('/:id')
  .get(protect, getTicketById)
  .put(protect, updateTicket)
  .delete(protect, deleteTicket);

router.route('/:id/comments')
  .post(protect, addComment);

module.exports = router;
