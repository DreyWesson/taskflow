// src/validation/organizationValidation.js
const Joi = require('joi');

// Schema for creating a new organization
const createOrganizationSchema = Joi.object({
  name: Joi.string().required().max(100),
  slug: Joi.string().required().pattern(/^[a-z0-9-]+$/).max(50),
  email: Joi.string().email().required(),
  phone: Joi.string().allow(null, ''),
  website: Joi.string().uri().allow(null, ''),
  logoUrl: Joi.string().uri().allow(null, ''),
  isActive: Joi.boolean().default(true),
  defaultThemeSettings: Joi.object().default({}),
  settings: Joi.object().default({}),
  plan: Joi.string().default('free'),
  planLimits: Joi.object().default({})
});

// Schema for updating an organization
const updateOrganizationSchema = Joi.object({
  name: Joi.string().max(100),
  email: Joi.string().email(),
  phone: Joi.string().allow(null, ''),
  website: Joi.string().uri().allow(null, ''),
  logoUrl: Joi.string().uri().allow(null, ''),
  isActive: Joi.boolean()
});

// Schema for updating organization settings
const organizationSettingsSchema = Joi.object({
  emailNotifications: Joi.boolean(),
  smsNotifications: Joi.boolean(),
  language: Joi.string(),
  timeFormat: Joi.string().valid('12h', '24h'),
  dateFormat: Joi.string(),
  customDomain: Joi.string(),
  privacySettings: Joi.object()
}).min(1);

// Schema for updating organization theme settings
const organizationThemeSettingsSchema = Joi.object({
  primaryColor: Joi.string().regex(/^#[0-9A-F]{6}$/i),
  secondaryColor: Joi.string().regex(/^#[0-9A-F]{6}$/i),
  accentColor: Joi.string().regex(/^#[0-9A-F]{6}$/i),
  fontFamily: Joi.string(),
  headerStyle: Joi.string(),
  buttonStyle: Joi.string(),
  customCss: Joi.string()
}).min(1);

// Schema for filtering organizations
const organizationFilterSchema = Joi.object({
  page: Joi.number().integer().min(1),
  limit: Joi.number().integer().min(1).max(100),
  name: Joi.string(),
  isActive: Joi.boolean(),
  plan: Joi.string(),
  sort: Joi.string(),
  order: Joi.string().valid('asc', 'desc')
});

module.exports = {
  createOrganizationSchema,
  updateOrganizationSchema,
  organizationSettingsSchema,
  organizationThemeSettingsSchema,
  organizationFilterSchema
};