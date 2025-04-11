// src/validation/eventValidation.js
const Joi = require('joi');

// Schema for creating a new event
const createEventSchema = Joi.object({
  title: Joi.string().max(100).required(),
  slug: Joi.string().pattern(/^[a-z0-9-]+$/).max(50),
  eventType: Joi.string().required(),
  description: Joi.string().allow(null, ''),
  location: Joi.object({
    name: Joi.string().allow(null, ''),
    address: Joi.string().allow(null, ''),
    googleMapsUrl: Joi.string().uri().allow(null, ''),
    coordinates: Joi.object({
      latitude: Joi.number(),
      longitude: Joi.number()
    }).allow(null)
  }).allow(null),
  themeColor: Joi.string().regex(/^#[0-9A-F]{6}$/i).allow(null, ''),
  accentColor: Joi.string().regex(/^#[0-9A-F]{6}$/i).allow(null, ''),
  fontFamily: Joi.string().allow(null, ''),
  startDate: Joi.date().iso().required(),
  endDate: Joi.date().iso().min(Joi.ref('startDate')),
  timezone: Joi.string().default('UTC'),
  rsvpDeadline: Joi.date().iso(),
  settings: Joi.object().default({}),
  status: Joi.string().valid('draft', 'published', 'archived').default('draft'),
  visibility: Joi.string().valid('public', 'private', 'password-protected').default('private')
});

// Schema for updating an event
const updateEventSchema = Joi.object({
  title: Joi.string().max(100),
  slug: Joi.string().pattern(/^[a-z0-9-]+$/).max(50),
  eventType: Joi.string(),
  description: Joi.string().allow(null, ''),
  location: Joi.object({
    name: Joi.string().allow(null, ''),
    address: Joi.string().allow(null, ''),
    googleMapsUrl: Joi.string().uri().allow(null, ''),
    coordinates: Joi.object({
      latitude: Joi.number(),
      longitude: Joi.number()
    }).allow(null)
  }).allow(null),
  themeColor: Joi.string().regex(/^#[0-9A-F]{6}$/i).allow(null, ''),
  accentColor: Joi.string().regex(/^#[0-9A-F]{6}$/i).allow(null, ''),
  fontFamily: Joi.string().allow(null, ''),
  startDate: Joi.date().iso(),
  endDate: Joi.date().iso().min(Joi.ref('startDate')),
  timezone: Joi.string(),
  rsvpDeadline: Joi.date().iso(),
  status: Joi.string().valid('draft', 'published', 'archived'),
  visibility: Joi.string().valid('public', 'private', 'password-protected')
});

// Schema for updating event settings
const updateEventSettingsSchema = Joi.object({
  allowPlusOnes: Joi.boolean(),
  maxPlusOnesPerGuest: Joi.number().integer().min(0),
  collectMealPreferences: Joi.boolean(),
  collectDietaryRestrictions: Joi.boolean(),
  collectSongRequests: Joi.boolean(),
  passwordProtection: Joi.object({
    enabled: Joi.boolean(),
    password: Joi.string()
  }),
  customQuestions: Joi.array().items(
    Joi.object({
      id: Joi.string().required(),
      type: Joi.string().required(),
      label: Joi.string().required(),
      required: Joi.boolean().default(false),
      options: Joi.array().items(Joi.string())
    })
  ),
  emailSettings: Joi.object({
    sendThankYou: Joi.boolean(),
    sendReminders: Joi.boolean(),
    reminderDays: Joi.number().integer().min(1)
  })
}).min(1);

// Schema for filtering events
const eventFilterSchema = Joi.object({
  page: Joi.number().integer().min(1),
  limit: Joi.number().integer().min(1).max(100),
  status: Joi.string().valid('draft', 'published', 'archived'),
  eventType: Joi.string(),
  visibility: Joi.string().valid('public', 'private', 'password-protected')
});

module.exports = {
  createEventSchema,
  updateEventSchema,
  updateEventSettingsSchema,
  eventFilterSchema
};