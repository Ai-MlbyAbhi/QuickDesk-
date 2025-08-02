const Ticket = require('../models/ticketModel');
const User = require('../models/userModel');
const asyncHandler = require('express-async-handler');
const { sendTicketCreatedEmail, sendTicketStatusUpdateEmail } = require('../services/emailService');

// @desc    Create new ticket
// @route   POST /api/tickets
// @access  Private (end_user, agent, admin)
const createTicket = asyncHandler(async (req, res) => {
  const { subject, description, category, priority } = req.body;

  if (!subject || !description || !category) {
    res.status(400);
    throw new Error('Please add all required fields');
  }

  // Create ticket
  const ticket = await Ticket.create({
    user: req.user.id,
    subject,
    description,
    category,
    priority: priority || 'Medium',
    attachment: req.file ? req.file.path : null,
  });

  if (ticket) {
    // Send email notification to user
    const user = await User.findById(req.user.id);
    if (user) {
      sendTicketCreatedEmail(user.email, ticket).catch(console.error);
    }
    res.status(201).json(ticket);
  } else {
    res.status(400);
    throw new Error('Invalid ticket data');
  }
});

// @desc    Get all tickets
// @route   GET /api/tickets
// @access  Private
const getTickets = asyncHandler(async (req, res) => {
  let query = {};

  // End users can only see their own tickets
  if (req.user.role === 'end_user') {
    query.user = req.user.id;
  }

  // Agents can see all tickets, but we can add filtering options
  if (req.user.role === 'agent' || req.user.role === 'admin') {
    // Optional: Add query parameters for filtering
    if (req.query.status) {
      query.status = req.query.status;
    }
    if (req.query.category) {
      query.category = req.query.category;
    }
    if (req.query.assignedTo) {
      query.assignedTo = req.query.assignedTo;
    }
  }

  const tickets = await Ticket.find(query)
    .populate('user', 'name email')
    .populate('assignedTo', 'name email')
    .sort({ createdAt: -1 });

  res.status(200).json(tickets);
});

// @desc    Get ticket by ID
// @route   GET /api/tickets/:id
// @access  Private
const getTicketById = asyncHandler(async (req, res) => {
  const ticket = await Ticket.findById(req.params.id)
    .populate('user', 'name email')
    .populate('assignedTo', 'name email');

  if (ticket) {
    // Check if user is authorized to view this ticket
    if (
      req.user.role === 'end_user' &&
      ticket.user._id.toString() !== req.user.id
    ) {
      res.status(401);
      throw new Error('Not authorized');
    }

    res.status(200).json(ticket);
  } else {
    res.status(404);
    throw new Error('Ticket not found');
  }
});

// @desc    Update ticket
// @route   PUT /api/tickets/:id
// @access  Private (agent, admin)
const updateTicket = asyncHandler(async (req, res) => {
  const ticket = await Ticket.findById(req.params.id);

  if (ticket) {
    // Only agents and admins can update tickets
    if (req.user.role !== 'agent' && req.user.role !== 'admin') {
      res.status(401);
      throw new Error('Not authorized');
    }

    // Store old status for email notification
    const oldStatus = ticket.status;

    // Update ticket fields
    ticket.subject = req.body.subject || ticket.subject;
    ticket.description = req.body.description || ticket.description;
    ticket.category = req.body.category || ticket.category;
    ticket.status = req.body.status || ticket.status;
    ticket.priority = req.body.priority || ticket.priority;
    
    if (req.body.assignedTo !== undefined) {
      ticket.assignedTo = req.body.assignedTo;
    }

    const updatedTicket = await ticket.save();
    
    // Populate the updated ticket with user and assignedTo details
    await updatedTicket.populate('user', 'name email');
    await updatedTicket.populate('assignedTo', 'name email');

    // Send email notification if status changed
    if (oldStatus !== updatedTicket.status) {
      const user = await User.findById(updatedTicket.user._id);
      if (user) {
        sendTicketStatusUpdateEmail(user.email, updatedTicket).catch(console.error);
      }
    }

    res.status(200).json(updatedTicket);
  } else {
    res.status(404);
    throw new Error('Ticket not found');
  }
});

// @desc    Delete ticket
// @route   DELETE /api/tickets/:id
// @access  Private (admin only)
const deleteTicket = asyncHandler(async (req, res) => {
  const ticket = await Ticket.findById(req.params.id);

  if (ticket) {
    // Only admins can delete tickets
    if (req.user.role !== 'admin') {
      res.status(401);
      throw new Error('Not authorized');
    }

    await ticket.remove();
    res.status(200).json({ message: 'Ticket removed' });
  } else {
    res.status(404);
    throw new Error('Ticket not found');
  }
});

// @desc    Add comment to ticket
// @route   POST /api/tickets/:id/comments
// @access  Private
const addComment = asyncHandler(async (req, res) => {
  const { text, isInternal } = req.body;
  const ticket = await Ticket.findById(req.params.id);

  if (ticket) {
    // Check if user is authorized to comment on this ticket
    if (
      req.user.role === 'end_user' &&
      ticket.user._id.toString() !== req.user.id
    ) {
      res.status(401);
      throw new Error('Not authorized');
    }

    const comment = {
      user: req.user.id,
      text,
      isInternal: isInternal || false,
    };

    ticket.comments.push(comment);
    const updatedTicket = await ticket.save();

    // Populate the updated ticket with user and assignedTo details
    await updatedTicket.populate('user', 'name email');
    await updatedTicket.populate('assignedTo', 'name email');

    res.status(201).json(updatedTicket);
  } else {
    res.status(404);
    throw new Error('Ticket not found');
  }
});

module.exports = {
  createTicket,
  getTickets,
  getTicketById,
  updateTicket,
  deleteTicket,
  addComment,
};
