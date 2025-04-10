// /**
//  * Enhanced Guest model
//  * Represents a guest invited to an event with extended attributes
//  */
// const { DataTypes, Model } = require('sequelize');
// const { sequelize } = require('../config/database');

// class Guest extends Model {}

// Guest.init(
//   {
//     id: {
//       type: DataTypes.UUID,
//       defaultValue: DataTypes.UUIDV4,
//       primaryKey: true,
//       allowNull: false,
//     },
//     eventId: {
//       type: DataTypes.UUID,
//       allowNull: false,
//       field: 'event_id',
//       references: {
//         model: 'events',
//         key: 'id',
//       },
//     },
//     // Guest can have either separate first/last name or a single fullName
//     firstName: {
//       type: DataTypes.STRING(255),
//       allowNull: true,
//       field: 'first_name',
//     },
//     lastName: {
//       type: DataTypes.STRING(255),
//       allowNull: true,
//       field: 'last_name',
//     },
//     fullName: {
//       type: DataTypes.STRING(512),
//       allowNull: true,
//       field: 'full_name',
//     },
//     email: {
//       type: DataTypes.STRING(255),
//       allowNull: false,
//       validate: {
//         isEmail: true,
//       },
//     },
//     phone: {
//       type: DataTypes.STRING(50),
//       allowNull: true,
//     },
//     invitationCode: {
//       type: DataTypes.STRING(50),
//       allowNull: false,
//       unique: true,
//       field: 'invitation_code',
//     },
//     allowedPlusOnes: {
//       type: DataTypes.INTEGER,
//       allowNull: false,
//       defaultValue: 0,
//       field: 'allowed_plus_ones',
//       validate: {
//         min: 0,
//       },
//     },
//     // Tracking invitation status
//     invitationSentAt: {
//       type: DataTypes.DATE,
//       allowNull: true,
//       field: 'invitation_sent_at',
//     },
//     invitationStatus: {
//       type: DataTypes.ENUM('pending', 'sent', 'delivered', 'opened', 'failed'),
//       allowNull: false,
//       defaultValue: 'pending',
//       field: 'invitation_status',
//     },
//     // Relationship to couple/event
//     coupleConnection: {
//       type: DataTypes.STRING(50),
//       allowNull: true,
//       field: 'couple_connection',
//       comment: 'e.g., bride, groom, both',
//     },
//     relationshipCategory: {
//       type: DataTypes.STRING(50),
//       allowNull: true,
//       field: 'relationship_category',
//       comment: 'e.g., family, friend, colleague',
//     },
//     specificRelationship: {
//       type: DataTypes.STRING(50),
//       allowNull: true,
//       field: 'specific_relationship',
//       comment: 'e.g., sibling, cousin, college friend',
//     },
//     // Grouping
//     group: {
//       type: DataTypes.STRING(255),
//       allowNull: true,
//     },
//     table: {
//       type: DataTypes.STRING(50),
//       allowNull: true,
//       comment: 'Assigned table for seating arrangements',
//     },
//     // Guest types
//     type: {
//       type: DataTypes.ENUM('primary', 'plus_one'),
//       allowNull: false,
//       defaultValue: 'primary',
//     },
//     primaryGuestId: {
//       type: DataTypes.UUID,
//       allowNull: true,
//       field: 'primary_guest_id',
//       references: {
//         model: 'guests',
//         key: 'id',
//       },
//     },
//     ageGroup: {
//       type: DataTypes.ENUM('adult', 'teen', 'child', 'infant'),
//       allowNull: true,
//       field: 'age_group',
//     },
//     // Communication preferences
//     preferredContactMethod: {
//       type: DataTypes.ENUM('email', 'phone', 'whatsapp', 'sms'),
//       allowNull: true,
//       field: 'preferred_contact_method',
//     },
//     // QR code and check-in
//     qrCodeUrl: {
//       type: DataTypes.STRING(1024),
//       allowNull: true,
//       field: 'qr_code_url',
//     },
//     checkInStatus: {
//       type: DataTypes.JSONB,
//       allowNull: true,
//       field: 'check_in_status',
//       defaultValue: null,
//       comment: 'Check-in status for each schedule item',
//     },
//     // Additional fields
//     notes: {
//       type: DataTypes.TEXT,
//       allowNull: true,
//     },
//     tags: {
//       type: DataTypes.ARRAY(DataTypes.STRING),
//       allowNull: true,
//       defaultValue: [],
//     },
//     isVIP: {
//       type: DataTypes.BOOLEAN,
//       allowNull: false,
//       defaultValue: false,
//       field: 'is_vip',
//     },
//     // Extensibility
//     metadata: {
//       type: DataTypes.JSONB,
//       allowNull: true,
//     },
//     createdAt: {
//       type: DataTypes.DATE,
//       allowNull: false,
//       field: 'created_at',
//     },
//     updatedAt: {
//       type: DataTypes.DATE,
//       allowNull: false,
//       field: 'updated_at',
//     },
//     deletedAt: {
//       type: DataTypes.DATE,
//       allowNull: true,
//       field: 'deleted_at',
//     },
//   },
//   {
//     sequelize,
//     modelName: 'Guest',
//     tableName: 'guests',
//     timestamps: true,
//     paranoid: true, // Enable soft deletion
//     indexes: [
//       {
//         unique: true,
//         fields: ['invitation_code'],
//       },
//       {
//         fields: ['event_id'],
//       },
//       {
//         fields: ['email'],
//       },
//       {
//         fields: ['invitation_status'],
//       },
//       {
//         fields: ['type'],
//       },
//       {
//         fields: ['primary_guest_id'],
//       },
//       {
//         fields: ['couple_connection'],
//       },
//       {
//         fields: ['relationship_category'],
//       },
//       {
//         fields: ['group'],
//       },
//       {
//         fields: ['table'],
//       },
//       {
//         fields: ['is_vip'],
//       },
//     ],
//   },
// );

// // Add self-reference for plus ones
// Guest.hasMany(Guest, {
//   as: 'plusOnes',
//   foreignKey: 'primaryGuestId',
// });

// module.exports = Guest;


// /**
//  * Guest model
//  * Represents a guest invited to an event
//  */
// const { DataTypes, Model } = require('sequelize');
// const { sequelize } = require('../config/database');

// class Guest extends Model {}

// Guest.init(
//   {
//     id: {
//       type: DataTypes.UUID,
//       defaultValue: DataTypes.UUIDV4,
//       primaryKey: true,
//       allowNull: false,
//     },
//     eventId: {
//       type: DataTypes.UUID,
//       allowNull: false,
//       field: 'event_id',
//       references: {
//         model: 'events',
//         key: 'id',
//       },
//     },
//     firstName: {
//       type: DataTypes.STRING(255),
//       allowNull: false,
//       field: 'first_name',
//       validate: {
//         notEmpty: true,
//       },
//     },
//     lastName: {
//       type: DataTypes.STRING(255),
//       allowNull: true,
//       field: 'last_name',
//     },
//     email: {
//       type: DataTypes.STRING(255),
//       allowNull: false,
//       validate: {
//         isEmail: true,
//       },
//     },
//     phone: {
//       type: DataTypes.STRING(50),
//       allowNull: true,
//     },
//     invitationCode: {
//       type: DataTypes.STRING(50),
//       allowNull: false,
//       unique: true,
//       field: 'invitation_code',
//     },
//     allowedPlusOnes: {
//       type: DataTypes.INTEGER,
//       allowNull: false,
//       defaultValue: 0,
//       field: 'allowed_plus_ones',
//       validate: {
//         min: 0,
//       },
//     },
//     invitationSentAt: {
//       type: DataTypes.DATE,
//       allowNull: true,
//       field: 'invitation_sent_at',
//     },
//     invitationStatus: {
//       type: DataTypes.ENUM('pending', 'sent', 'delivered', 'opened', 'failed'),
//       allowNull: false,
//       defaultValue: 'pending',
//       field: 'invitation_status',
//     },
//     group: {
//       type: DataTypes.STRING(255),
//       allowNull: true,
//     },
//     type: {
//       type: DataTypes.ENUM('primary', 'plus_one'),
//       allowNull: false,
//       defaultValue: 'primary',
//     },
//     primaryGuestId: {
//       type: DataTypes.UUID,
//       allowNull: true,
//       field: 'primary_guest_id',
//       references: {
//         model: 'guests',
//         key: 'id',
//       },
//     },
//     notes: {
//       type: DataTypes.TEXT,
//       allowNull: true,
//     },
//     metadata: {
//       type: DataTypes.JSONB,
//       allowNull: true,
//     },
//     createdAt: {
//       type: DataTypes.DATE,
//       allowNull: false,
//       field: 'created_at',
//     },
//     updatedAt: {
//       type: DataTypes.DATE,
//       allowNull: false,
//       field: 'updated_at',
//     },
//     deletedAt: {
//       type: DataTypes.DATE,
//       allowNull: true,
//       field: 'deleted_at',
//     },
//   },
//   {
//     sequelize,
//     modelName: 'Guest',
//     tableName: 'guests',
//     timestamps: true,
//     paranoid: true, // Enable soft deletion
//     indexes: [
//       {
//         unique: true,
//         fields: ['invitation_code'],
//       },
//       {
//         fields: ['event_id'],
//       },
//       {
//         fields: ['email'],
//       },
//       {
//         fields: ['invitation_status'],
//       },
//       {
//         fields: ['type'],
//       },
//       {
//         fields: ['primary_guest_id'],
//       },
//     ],
//   },
// );

// // Self-reference for plus ones will be handled in models/index.js
// // to avoid duplicate association definitions

// module.exports = Guest;
/**
 * Enhanced Guest model
 * Represents a guest invited to an event with extended attributes
 */
const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('../config/database');

class Guest extends Model {}

Guest.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      allowNull: false,
    },
    eventId: {
      type: DataTypes.UUID,
      allowNull: false,
      field: 'event_id',
      references: {
        model: 'events',
        key: 'id',
      },
    },
    // Guest can have either separate first/last name or a single fullName
    firstName: {
      type: DataTypes.STRING(255),
      allowNull: true,
      field: 'first_name',
    },
    lastName: {
      type: DataTypes.STRING(255),
      allowNull: true,
      field: 'last_name',
    },
    fullName: {
      type: DataTypes.STRING(512),
      allowNull: true,
      field: 'full_name',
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
    invitationCode: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true,
      field: 'invitation_code',
    },
    allowedPlusOnes: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
      field: 'allowed_plus_ones',
      validate: {
        min: 0,
      },
    },
    // Tracking invitation status
    invitationSentAt: {
      type: DataTypes.DATE,
      allowNull: true,
      field: 'invitation_sent_at',
    },
    invitationStatus: {
      type: DataTypes.ENUM('pending', 'sent', 'delivered', 'opened', 'failed'),
      allowNull: false,
      defaultValue: 'pending',
      field: 'invitation_status',
    },
    // Relationship to couple/event
    coupleConnection: {
      type: DataTypes.STRING(50),
      allowNull: true,
      field: 'couple_connection',
      comment: 'e.g., bride, groom, both',
    },
    relationshipCategory: {
      type: DataTypes.STRING(50),
      allowNull: true,
      field: 'relationship_category',
      comment: 'e.g., family, friend, colleague',
    },
    specificRelationship: {
      type: DataTypes.STRING(50),
      allowNull: true,
      field: 'specific_relationship',
      comment: 'e.g., sibling, cousin, college friend',
    },
    // Grouping
    group: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    table: {
      type: DataTypes.STRING(50),
      allowNull: true,
      comment: 'Assigned table for seating arrangements',
    },
    // Guest types
    type: {
      type: DataTypes.ENUM('primary', 'plus_one'),
      allowNull: false,
      defaultValue: 'primary',
    },
    primaryGuestId: {
      type: DataTypes.UUID,
      allowNull: true,
      field: 'primary_guest_id',
      references: {
        model: 'guests',
        key: 'id',
      },
    },
    ageGroup: {
      type: DataTypes.ENUM('adult', 'teen', 'child', 'infant'),
      allowNull: true,
      field: 'age_group',
    },
    // Communication preferences
    preferredContactMethod: {
      type: DataTypes.ENUM('email', 'phone', 'whatsapp', 'sms'),
      allowNull: true,
      field: 'preferred_contact_method',
    },
    // QR code and check-in
    qrCodeUrl: {
      type: DataTypes.STRING(1024),
      allowNull: true,
      field: 'qr_code_url',
    },
    checkInStatus: {
      type: DataTypes.JSONB,
      allowNull: true,
      field: 'check_in_status',
      defaultValue: null,
      comment: 'Check-in status for each schedule item',
    },
    // Additional fields
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    tags: {
      type: DataTypes.ARRAY(DataTypes.STRING),
      allowNull: true,
      defaultValue: [],
    },
    isVIP: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
      field: 'is_vip',
    },
    // Extensibility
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
    modelName: 'Guest',
    tableName: 'guests',
    timestamps: true,
    paranoid: true, // Enable soft deletion
    indexes: [
      {
        unique: true,
        fields: ['invitation_code'],
      },
      {
        fields: ['event_id'],
      },
      {
        fields: ['email'],
      },
      {
        fields: ['invitation_status'],
      },
      {
        fields: ['type'],
      },
      {
        fields: ['primary_guest_id'],
      },
      {
        fields: ['couple_connection'],
      },
      {
        fields: ['relationship_category'],
      },
      {
        fields: ['group'],
      },
      {
        fields: ['table'],
      },
      {
        fields: ['is_vip'],
      },
    ],
  },
);

// NOTE: The self-reference for plus ones is defined in models/index.js
// to avoid duplicate association definitions

module.exports = Guest;