// src/validation/guestValidation.js
const Joi = require('joi');

// Schema for creating a new guest
const createGuestSchema = Joi.object({
  eventId: Joi.string().required(),
  firstName: Joi.string().max(50),
  lastName: Joi.string().max(50),
  fullName: Joi.string().max(100),
  email: Joi.string().email().allow(null, ''),
  phone: Joi.string().allow(null, ''),
  invitationCode: Joi.string(),
  coupleConnection: Joi.string().allow(null, ''),
  relationshipCategory: Joi.string().allow(null, ''),
  specificRelationship: Joi.string().allow(null, ''),
  group: Joi.string().allow(null, ''),
  table: Joi.string().allow(null, ''),
  type: Joi.string().valid('primary', 'plus_one').default('primary'),
  primaryGuestId: Joi.string().allow(null),
  allowedPlusOnes: Joi.number().integer().min(0).default(0),
  invitationStatus: Joi.string().valid('not_sent', 'sent', 'delivered', 'failed').default('not_sent'),
  ageGroup: Joi.string().valid('adult', 'teen', 'child', 'infant').allow(null),
  preferredContactMethod: Joi.string().valid('email', 'phone', 'whatsapp', 'sms').allow(null),
  notes: Joi.string().allow(null, ''),
  tags: Joi.array().items(Joi.string()),
  isVIP: Joi.boolean().default(false),
  metadata: Joi.object().allow(null)
})
.or('firstName', 'fullName')
.custom((value, helpers) => {
  // Ensure both firstName and lastName are present if fullName is not
  if (!value.fullName && (!value.firstName || !value.lastName)) {
    return helpers.error('custom.nameRequired');
  }
  return value;
})
.messages({
  'custom.nameRequired': 'Either fullName or both firstName and lastName must be provided'
});

// Schema for updating a guest
const updateGuestSchema = Joi.object({
  firstName: Joi.string().max(50),
  lastName: Joi.string().max(50),
  fullName: Joi.string().max(100),
  email: Joi.string().email().allow(null, ''),
  phone: Joi.string().allow(null, ''),
  coupleConnection: Joi.string().allow(null, ''),
  relationshipCategory: Joi.string().allow(null, ''),
  specificRelationship: Joi.string().allow(null, ''),
  group: Joi.string().allow(null, ''),
  table: Joi.string().allow(null, ''),
  allowedPlusOnes: Joi.number().integer().min(0),
  invitationStatus: Joi.string().valid('not_sent', 'sent', 'delivered', 'failed'),
  ageGroup: Joi.string().valid('adult', 'teen', 'child', 'infant').allow(null),
  preferredContactMethod: Joi.string().valid('email', 'phone', 'whatsapp', 'sms').allow(null),
  notes: Joi.string().allow(null, ''),
  tags: Joi.array().items(Joi.string()),
  isVIP: Joi.boolean(),
  metadata: Joi.object().allow(null)
});

// Schema for creating a plus-one guest
const plusOneSchema = Joi.object({
  firstName: Joi.string().max(50),
  lastName: Joi.string().max(50),
  fullName: Joi.string().max(100),
  email: Joi.string().email().allow(null, ''),
  phone: Joi.string().allow(null, ''),
  relationshipCategory: Joi.string().allow(null, ''),
  specificRelationship: Joi.string().allow(null, ''),
  ageGroup: Joi.string().valid('adult', 'teen', 'child', 'infant').allow(null),
  preferredContactMethod: Joi.string().valid('email', 'phone', 'whatsapp', 'sms').allow(null),
  notes: Joi.string().allow(null, '')
})
.or('firstName', 'fullName')
.custom((value, helpers) => {
  // Ensure both firstName and lastName are present if fullName is not
  if (!value.fullName && (!value.firstName || !value.lastName)) {
    return helpers.error('custom.nameRequired');
  }
  return value;
})
.messages({
  'custom.nameRequired': 'Either fullName or both firstName and lastName must be provided'
});

// Schema for bulk importing guests
const bulkImportSchema = Joi.object({
  guests: Joi.array().items(createGuestSchema).min(1).required()
});

// Schema for filtering guests
const guestFilterSchema = Joi.object({
  page: Joi.number().integer().min(1),
  limit: Joi.number().integer().min(1).max(100),
  name: Joi.string(),
  email: Joi.string(),
  group: Joi.string(),
  table: Joi.string(),
  relationshipCategory: Joi.string(),
  invitationStatus: Joi.string().valid('not_sent', 'sent', 'delivered', 'failed'),
  isVIP: Joi.boolean(),
  sort: Joi.string(),
  order: Joi.string().valid('asc', 'desc')
});

// Schema for marking invitation as sent
const markInvitationSchema = Joi.object({
  method: Joi.string().valid('email', 'sms', 'physical').default('email')
});

module.exports = {
  createGuestSchema,
  updateGuestSchema,
  plusOneSchema,
  bulkImportSchema,
  guestFilterSchema,
  markInvitationSchema
};