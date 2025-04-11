const express = require('express');
const { ValidationError } = require('../errors');

const router = express.Router();

// Import route modules
const organizationsRouter = require('./organizations');
const eventsRouter = require('./events');
const guestsRouter = require('./guests');
const rsvpsRouter = require('./rsvps');
const publicEventsRouter = require('./publicEvents');

// Public routes
router.use('/public/events', publicEventsRouter);

// Private organization routes
router.use('/organizations', organizationsRouter);
router.use('/organizations/:organizationSlug/events', eventsRouter);
router.use('/organizations/:organizationSlug/events/:eventId/guests', guestsRouter);
router.use('/organizations/:organizationSlug/events/:eventId/rsvps', rsvpsRouter);

// Fallback for invalid routes
router.use((req, res, next) => {
  next(new ValidationError(`Invalid route: ${req.method} ${req.originalUrl}`));
});

module.exports = router;