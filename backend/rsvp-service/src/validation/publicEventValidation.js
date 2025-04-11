// src/validation/publicEventValidation.js
const Joi = require('joi');
const { submitRSVPSchema } = require('./rsvpValidation');

// Schema for submitting RSVP via invitation code in public routes
// This extends the existing RSVP schema with the invitationCode field
const publicRSVPSchema = submitRSVPSchema.keys({
  invitationCode: Joi.string().required().messages({
    'any.required': 'Invitation code is required'
  })
});

// Schema for verifying event password
const eventPasswordSchema = Joi.object({
  password: Joi.string().allow(null, '')
});

module.exports = {
  publicRSVPSchema,
  eventPasswordSchema
};