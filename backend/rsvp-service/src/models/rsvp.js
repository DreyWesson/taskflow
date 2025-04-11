/**
 * Enhanced RSVP model
 * Represents a guest's detailed response to an event invitation
 */
const { DataTypes, Model } = require("sequelize");
const { sequelize } = require("../config/database");

class RSVP extends Model {}

RSVP.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      allowNull: false,
    },
    guestId: {
      type: DataTypes.UUID,
      allowNull: false,
      field: "guest_id",
      references: {
        model: "guests",
        key: "id",
      },
    },
    eventId: {
      type: DataTypes.UUID,
      allowNull: false,
      field: "event_id",
      references: {
        model: "events",
        key: "id",
      },
    },
    status: {
      type: DataTypes.ENUM("pending", "attending", "declined", "maybe"),
      allowNull: false,
      defaultValue: "pending",
    },
    responseDate: {
      type: DataTypes.DATE,
      allowNull: true,
      field: "response_date",
    },
    plusOneCount: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
      field: "plus_one_count",
      validate: {
        min: 0,
      },
    },
    // Schedule items the guest will attend
    scheduleItems: {
      type: DataTypes.JSONB,
      allowNull: true,
      field: "schedule_items",
      defaultValue: [],
      comment: "Array of schedule item IDs the guest will attend",
    },
    // Meal preferences
    mealPreferences: {
      type: DataTypes.JSONB,
      allowNull: true,
      field: "meal_preferences",
      defaultValue: null,
    },
    // dietaryRestrictions: {
    //   type: DataTypes.TEXT,
    //   allowNull: true,
    //   field: 'dietary_restrictions',
    // },
    dietaryRestrictions: {
      type: DataTypes.JSONB,
      allowNull: true,
      field: "dietary_restrictions",
      defaultValue: [],
    },
    // Attire preferences or selections
    attireChoices: {
      type: DataTypes.JSONB,
      allowNull: true,
      field: "attire_choices",
      defaultValue: null,
    },
    // Additional custom fields
    formResponses: {
      type: DataTypes.JSONB,
      allowNull: true,
      field: "form_responses",
      defaultValue: {},
      comment: "Key-value pairs of form field IDs and responses",
    },
    comments: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    // songRequests: {
    //   type: DataTypes.TEXT,
    //   allowNull: true,
    //   field: "song_requests",
    // },
    songRequests: {
      type: DataTypes.JSONB,
      allowNull: true,
      field: "song_requests",
      defaultValue: [],
    },
    // Tracking data
    ipAddress: {
      type: DataTypes.STRING(45),
      allowNull: true,
      field: "ip_address",
    },
    userAgent: {
      type: DataTypes.STRING(1024),
      allowNull: true,
      field: "user_agent",
    },
    submissionDevice: {
      type: DataTypes.STRING(50),
      allowNull: true,
      field: "submission_device",
    },
    // Communications preferences
    notificationSettings: {
      type: DataTypes.JSONB,
      allowNull: false,
      defaultValue: {
        email: true,
        sms: false,
      },
      field: "notification_settings",
    },
    metadata: {
      type: DataTypes.JSONB,
      allowNull: true,
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      field: "created_at",
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      field: "updated_at",
    },
    deletedAt: {
      type: DataTypes.DATE,
      allowNull: true,
      field: "deleted_at",
    },
  },
  {
    sequelize,
    modelName: "RSVP",
    tableName: "rsvps",
    timestamps: true,
    paranoid: true,
    indexes: [
      {
        unique: true,
        fields: ["guest_id"],
      },
      {
        fields: ["event_id"],
      },
      {
        fields: ["status"],
      },
      {
        fields: ["response_date"],
      },
    ],
  }
);

module.exports = RSVP;
