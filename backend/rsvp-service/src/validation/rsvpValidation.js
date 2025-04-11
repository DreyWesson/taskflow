// src/validation/rsvpValidation.js
const Joi = require('joi');

// Schema for submitting an RSVP
const submitRSVPSchema = Joi.object({
  status: Joi.string().valid('attending', 'not_attending', 'pending', 'maybe').required(),
  plusOneCount: Joi.number().integer().min(0).default(0),
  mealPreferences: Joi.object().allow(null),
  dietaryRestrictions: Joi.array().items(Joi.string()).allow(null),
  comments: Joi.string().allow(null, ''),
  songRequests: Joi.array().items(Joi.string()).allow(null),
  scheduleItems: Joi.array().items(
    Joi.object({
      id: Joi.string().required(),
      attending: Joi.boolean().required()
    })
  ),
  attireChoices: Joi.object().allow(null),
  formResponses: Joi.object().allow(null),
  notificationSettings: Joi.object({
    email: Joi.boolean().default(true),
    sms: Joi.boolean().default(false)
  }).default({ email: true, sms: false })
});

// Schema for updating an RSVP
const updateRSVPSchema = Joi.object({
  status: Joi.string().valid('attending', 'not_attending', 'pending', 'maybe'),
  plusOneCount: Joi.number().integer().min(0),
  mealPreferences: Joi.object().allow(null),
  dietaryRestrictions: Joi.array().items(Joi.string()).allow(null),
  comments: Joi.string().allow(null, ''),
  songRequests: Joi.array().items(Joi.string()).allow(null),
  scheduleItems: Joi.array().items(
    Joi.object({
      id: Joi.string().required(),
      attending: Joi.boolean().required()
    })
  ),
  attireChoices: Joi.object().allow(null),
  formResponses: Joi.object().allow(null),
  notificationSettings: Joi.object({
    email: Joi.boolean(),
    sms: Joi.boolean()
  })
});

// Schema for updating RSVP status
const updateRSVPStatusSchema = Joi.object({
  status: Joi.string().valid('attending', 'not_attending', 'pending', 'maybe').required()
});

// Schema for updating schedule item attendance
const updateScheduleItemSchema = Joi.object({
  attending: Joi.boolean().required()
});

// Schema for filtering RSVPs
const rsvpFilterSchema = Joi.object({
  status: Joi.string().valid('attending', 'not_attending', 'pending', 'maybe'),
  guestName: Joi.string(),
  scheduleItemId: Joi.string(),
  page: Joi.number().integer().min(1),
  limit: Joi.number().integer().min(1).max(100)
});

// Schema for RSVP by invitation code
const rsvpByInvitationCodeSchema = Joi.object({
  invitationCode: Joi.string().required(),
  status: Joi.string().valid('attending', 'not_attending', 'pending', 'maybe').required(),
  plusOneCount: Joi.number().integer().min(0).default(0),
  mealPreferences: Joi.object().allow(null),
  dietaryRestrictions: Joi.array().items(Joi.string()).allow(null),
  comments: Joi.string().allow(null, ''),
  songRequests: Joi.array().items(Joi.string()).allow(null),
  scheduleItems: Joi.array().items(
    Joi.object({
      id: Joi.string().required(),
      attending: Joi.boolean().required()
    })
  ),
  attireChoices: Joi.object().allow(null),
  formResponses: Joi.object().allow(null),
  notificationSettings: Joi.object({
    email: Joi.boolean().default(true),
    sms: Joi.boolean().default(false)
  }).default({ email: true, sms: false })
});

module.exports = {
  submitRSVPSchema,
  updateRSVPSchema,
  updateRSVPStatusSchema,
  updateScheduleItemSchema,
  rsvpFilterSchema,
  rsvpByInvitationCodeSchema
};