/**
 * Complete Models index module
 * Initializes Sequelize models and their associations
 */
const { sequelize } = require('../config/database');

// Core models
const Organization = require('./organization');
const User = require('./user');
const StaffPreference = require('./staff-preference');
const Event = require('./event');
const Guest = require('./guest');
const RSVP = require('./rsvp');

// Additional models
const EventImage = require('./event-image');
const ScheduleItem = require('./schedule-item');
const EventSection = require('./event-section');
const FormConfig = require('./form-config');
const QRCode = require('./qr-code');
const Attire = require('./attire');
const CheckIn = require('./check-in');
const RegistryItem = require('./registry-item');

// Define model associations
function initializeAssociations() {
  // Organization (tenant) associations
  Organization.hasMany(Event, {
    foreignKey: {
      name: 'organizationId',
      allowNull: false,
    },
    onDelete: 'CASCADE',
  });
  Event.belongsTo(Organization, {
    foreignKey: 'organizationId',
  });

  Organization.hasMany(User, {
    foreignKey: {
      name: 'organizationId',
      allowNull: false,
    },
    onDelete: 'CASCADE',
  });
  User.belongsTo(Organization, {
    foreignKey: 'organizationId',
  });

  Organization.hasMany(StaffPreference, {
    foreignKey: {
      name: 'organizationId',
      allowNull: false,
    },
    onDelete: 'CASCADE',
  });
  StaffPreference.belongsTo(Organization, {
    foreignKey: 'organizationId',
  });

  Organization.hasMany(QRCode, {
    foreignKey: {
      name: 'organizationId',
      allowNull: false,
    },
    onDelete: 'CASCADE',
  });
  QRCode.belongsTo(Organization, {
    foreignKey: 'organizationId',
  });

  // User and preferences associations
  User.hasOne(StaffPreference, {
    foreignKey: {
      name: 'userId',
      allowNull: false,
    },
    onDelete: 'CASCADE',
  });
  StaffPreference.belongsTo(User, {
    foreignKey: 'userId',
  });

  // Event associations
  Event.hasMany(EventImage, {
    foreignKey: {
      name: 'eventId',
      allowNull: false,
    },
    onDelete: 'CASCADE',
  });
  EventImage.belongsTo(Event, {
    foreignKey: 'eventId',
  });

  Event.hasMany(ScheduleItem, {
    foreignKey: {
      name: 'eventId',
      allowNull: false,
    },
    onDelete: 'CASCADE',
  });
  ScheduleItem.belongsTo(Event, {
    foreignKey: 'eventId',
  });

  Event.hasMany(EventSection, {
    foreignKey: {
      name: 'eventId',
      allowNull: false,
    },
    onDelete: 'CASCADE',
  });
  EventSection.belongsTo(Event, {
    foreignKey: 'eventId',
  });

  Event.hasMany(FormConfig, {
    foreignKey: {
      name: 'eventId',
      allowNull: false,
    },
    onDelete: 'CASCADE',
  });
  FormConfig.belongsTo(Event, {
    foreignKey: 'eventId',
  });

  Event.hasMany(Attire, {
    foreignKey: {
      name: 'eventId',
      allowNull: true,
    },
    onDelete: 'CASCADE',
  });
  Attire.belongsTo(Event, {
    foreignKey: 'eventId',
  });

  Event.hasMany(QRCode, {
    foreignKey: {
      name: 'eventId',
      allowNull: true,
    },
    onDelete: 'CASCADE',
  });
  QRCode.belongsTo(Event, {
    foreignKey: 'eventId',
  });

  Event.hasMany(RegistryItem, {
    foreignKey: {
      name: 'eventId',
      allowNull: false,
    },
    onDelete: 'CASCADE',
  });
  RegistryItem.belongsTo(Event, {
    foreignKey: 'eventId',
  });

  Event.hasMany(Guest, {
    foreignKey: {
      name: 'eventId',
      allowNull: false,
    },
    onDelete: 'CASCADE',
  });
  Guest.belongsTo(Event, {
    foreignKey: 'eventId',
  });

  Event.hasMany(RSVP, {
    foreignKey: 'eventId',
    allowNull: false,
  });
  RSVP.belongsTo(Event, {
    foreignKey: 'eventId',
  });

  Event.hasMany(CheckIn, {
    foreignKey: {
      name: 'eventId',
      allowNull: false,
    },
    onDelete: 'CASCADE',
  });
  CheckIn.belongsTo(Event, {
    foreignKey: 'eventId',
  });

  // Schedule Item associations
  ScheduleItem.hasMany(Attire, {
    foreignKey: {
      name: 'scheduleItemId',
      allowNull: true,
    },
    onDelete: 'CASCADE',
  });
  Attire.belongsTo(ScheduleItem, {
    foreignKey: 'scheduleItemId',
  });

  ScheduleItem.hasMany(QRCode, {
    foreignKey: {
      name: 'scheduleItemId',
      allowNull: true,
    },
    onDelete: 'CASCADE',
  });
  QRCode.belongsTo(ScheduleItem, {
    foreignKey: 'scheduleItemId',
  });

  ScheduleItem.hasMany(CheckIn, {
    foreignKey: {
      name: 'scheduleItemId',
      allowNull: true,
    },
    onDelete: 'CASCADE',
  });
  CheckIn.belongsTo(ScheduleItem, {
    foreignKey: 'scheduleItemId',
  });

  // Guest associations
  Guest.hasOne(RSVP, {
    foreignKey: {
      name: 'guestId',
      allowNull: false,
    },
    onDelete: 'CASCADE',
  });
  RSVP.belongsTo(Guest, {
    foreignKey: 'guestId',
  });

  Guest.hasMany(QRCode, {
    foreignKey: {
      name: 'guestId',
      allowNull: true,
    },
    onDelete: 'CASCADE',
  });
  QRCode.belongsTo(Guest, {
    foreignKey: 'guestId',
  });

  Guest.hasMany(CheckIn, {
    foreignKey: {
      name: 'guestId',
      allowNull: false,
    },
    onDelete: 'CASCADE',
  });
  CheckIn.belongsTo(Guest, {
    foreignKey: 'guestId',
  });

  // Plus-one relationship (self-reference)
  Guest.hasMany(Guest, {
    as: 'plusOnes',
    foreignKey: 'primaryGuestId',
    onDelete: 'CASCADE',
  });
  Guest.belongsTo(Guest, {
    as: 'primaryGuest',
    foreignKey: 'primaryGuestId',
  });

  // QR Code associations
  QRCode.hasMany(CheckIn, {
    foreignKey: {
      name: 'qrCodeId',
      allowNull: true,
    },
    onDelete: 'SET NULL',
  });
  CheckIn.belongsTo(QRCode, {
    foreignKey: 'qrCodeId',
  });
}

// Initialize associations
initializeAssociations();

module.exports = {
  sequelize,
  Organization,
  User,
  StaffPreference,
  Event,
  Guest,
  RSVP,
  EventImage,
  ScheduleItem,
  EventSection,
  FormConfig,
  QRCode,
  Attire,
  CheckIn,
  RegistryItem,
};