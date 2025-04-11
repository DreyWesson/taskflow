/**
 * Enhanced Event model
 * Extends the basic Event model with additional fields for rich event details
 */
const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('../config/database');

class Event extends Model {}

Event.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      allowNull: false,
    },
    organizationId: {
      type: DataTypes.UUID,
      allowNull: false,
      field: 'organization_id',
      references: {
        model: 'organizations',
        key: 'id',
      },
    },
    title: {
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
    eventType: {
      type: DataTypes.STRING(50),
      allowNull: true,
      field: 'event_type',
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    // Rich content
    story: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    location: {
      // type: DataTypes.STRING(1024),
      type: DataTypes.JSONB,
      allowNull: true,
      comment: 'Structured location data including address, coordinates, and Google Maps URL'
    },
    // Theme settings
    themeColor: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: 'theme_color',
    },
    accentColor: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: 'accent_color',
    },
    fontFamily: {
      type: DataTypes.STRING(100),
      allowNull: true,
      field: 'font_family',
    },
    // Date fields
    startDate: {
      type: DataTypes.DATE,
      allowNull: false,
      field: 'start_date',
    },
    endDate: {
      type: DataTypes.DATE,
      allowNull: true,
      field: 'end_date',
    },
    timezone: {
      type: DataTypes.STRING(50),
      allowNull: false,
      defaultValue: 'UTC',
    },
    maxGuests: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'max_guests',
      validate: {
        min: 0,
      },
    },
    isPublic: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
      field: 'is_public',
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
      field: 'is_active',
    },
    status: {
      type: DataTypes.ENUM('draft', 'published', 'archived'),
      allowNull: false,
      defaultValue: 'draft',
    },
    visibility: {
      type: DataTypes.ENUM('public', 'private', 'password-protected'),
      allowNull: false,
      defaultValue: 'private',
    },
    publishedAt: {
      type: DataTypes.DATE,
      allowNull: true,
      field: 'published_at',
    },
    rsvpDeadline: {
      type: DataTypes.DATE,
      allowNull: true,
      field: 'rsvp_deadline',
    },
    // JSONB fields for flexible storage
    settings: {
      type: DataTypes.JSONB,
      allowNull: false,
      defaultValue: {
        privacy: {
          requirePassword: false,
          accessPassword: '',
          showGuestList: true,
        },
        rsvp: {
          allowPlusOnes: true,
          maxGuestsPerInvitation: 2,
          allowComments: true,
          showDietaryRestrictions: true,
          rsvpConfirmationEmail: true,
          autoResponderMessage: 'Thank you for your RSVP!',
        },
        design: {
          fontPairing: 'elegant',
          buttonStyle: 'rounded',
          animations: true,
        },
        sharing: {
          enableSharing: true,
          allowSocialSharing: true,
          customSharingMessage: 'Join us for our special day!',
        },
        notifications: {
          hostNotifications: true,
          sendReminderEmails: true,
          reminderDays: [30, 14, 7, 1],
        },
        analytics: {
          enableTracking: false,
        },
      },
    },
    formSettings: {
      type: DataTypes.JSONB,
      allowNull: true,
      field: 'form_settings',
    },
    metadata: {
      type: DataTypes.JSONB,
      allowNull: true,
    },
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
    modelName: 'Event',
    tableName: 'events',
    timestamps: true,
    paranoid: true, // Enable soft deletion
    indexes: [
      {
        unique: true,
        fields: ['slug'],
      },
      {
        fields: ['organization_id'],
      },
      {
        fields: ['status'],
      },
      {
        fields: ['event_type'],
      },
      {
        fields: ['visibility'],
      },
      {
        fields: ['is_active'],
      },
      {
        fields: ['start_date'],
      },
      {
        fields: ['published_at'],
      },
    ],
  },
);

module.exports = Event;