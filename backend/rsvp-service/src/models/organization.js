/**
 * Enhanced Organization model (tenant)
 * Represents an organization that owns events, with additional settings
 */
const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('../config/database');

class Organization extends Model {}

Organization.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      allowNull: false,
    },
    name: {
      type: DataTypes.STRING(255),
      allowNull: false,
      validate: {
        notEmpty: true,
      },
    },
    slug: {
      type: DataTypes.STRING(255),
      allowNull: false,
      unique: true,
      validate: {
        is: /^[a-z0-9-]+$/,
        notEmpty: true,
      },
    },
    email: {
      type: DataTypes.STRING(255),
      allowNull: false,
      validate: {
        isEmail: true,
      },
    },
    phone: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    website: {
      type: DataTypes.STRING(255),
      allowNull: true,
      validate: {
        isUrl: true,
      },
    },
    logoUrl: {
      type: DataTypes.STRING(1024),
      allowNull: true,
      field: 'logo_url',
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
      field: 'is_active',
    },
    // Organization-wide default theme settings
    defaultThemeSettings: {
      type: DataTypes.JSONB,
      allowNull: false,
      defaultValue: {
        theme: 'light',
        accentColor: '#6d28d9', // Default purple
        fontFamily: 'Inter, sans-serif',
        buttonStyle: 'rounded',
        animations: true,
      },
      field: 'default_theme_settings',
    },
    // Organization-wide settings and configuration
    settings: {
      type: DataTypes.JSONB,
      allowNull: false,
      defaultValue: {
        // Default settings for all events created by this organization
        events: {
          defaultVisibility: 'private',
          enableRSVP: true,
          enableQRCodes: true,
          enableRegistry: true,
        },
        // Admin and staff settings
        dashboard: {
          analyticsEnabled: true,
          defaultReportsPeriod: '30d',
          eventListLayout: 'card',
        },
        // Communication settings
        communications: {
          emailFooter: '',
          emailReplyTo: '',
          enableWhatsApp: false,
          enableSMS: false,
        },
        // Integration settings
        integrations: {},
      },
    },
    // Plan and subscription information
    plan: {
      type: DataTypes.STRING(50),
      allowNull: false,
      defaultValue: 'free',
    },
    planLimits: {
      type: DataTypes.JSONB,
      allowNull: false,
      field: 'plan_limits',
      defaultValue: {
        maxEvents: 10,
        maxGuestsPerEvent: 100,
        maxFileStorage: 1000, // MB
        features: ['basic'],
      },
    },
    subscriptionStatus: {
      type: DataTypes.ENUM('active', 'past_due', 'canceled', 'trialing'),
      allowNull: true,
      field: 'subscription_status',
    },
    // Extensibility
    metadata: {
      type: DataTypes.JSONB,
      allowNull: true,
    },
    // Timestamps
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      field: 'created_at',
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      field: 'updated_at',
    },
    deletedAt: {
      type: DataTypes.DATE,
      allowNull: true,
      field: 'deleted_at',
    },
  },
  {
    sequelize,
    modelName: 'Organization',
    tableName: 'organizations',
    timestamps: true,
    paranoid: true, // Enable soft deletion
    indexes: [
      {
        unique: true,
        fields: ['slug'],
      },
      {
        fields: ['email'],
      },
      {
        fields: ['plan'],
      },
      {
        fields: ['is_active'],
      },
      {
        fields: ['subscription_status'],
      },
    ],
  },
);

module.exports = Organization;