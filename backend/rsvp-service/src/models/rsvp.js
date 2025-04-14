/**
 * Enhanced RSVP model
 * Represents a guest's detailed response to an event invitation
 */
module.exports = (sequelize, DataTypes) => {
  const RSVP = sequelize.define('RSVP', {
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
  }, {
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
  });

  // Define associations
  RSVP.associate = function(models) {
    // Belongs to a guest
    RSVP.belongsTo(models.Guest, {
      foreignKey: 'guestId',
    });
    
    // Belongs to an event
    RSVP.belongsTo(models.Event, {
      foreignKey: 'eventId',
    });
  };

  // Instance methods
  RSVP.prototype.isAttending = function() {
    return this.status === 'attending';
  };

  RSVP.prototype.isDeclined = function() {
    return this.status === 'declined';
  };

  RSVP.prototype.isPending = function() {
    return this.status === 'pending';
  };

  RSVP.prototype.hasResponded = function() {
    return this.status !== 'pending';
  };

  RSVP.prototype.getFormResponse = function(fieldId) {
    if (!this.formResponses) return null;
    return this.formResponses[fieldId];
  };

  RSVP.prototype.isAttendingScheduleItem = function(scheduleItemId) {
    if (!this.scheduleItems || !Array.isArray(this.scheduleItems)) return false;
    return this.scheduleItems.includes(scheduleItemId);
  };

  RSVP.prototype.updateResponse = function(status, responseData = {}) {
    const updateObj = {
      status: status,
      responseDate: new Date()
    };

    // Merge in any additional response data
    if (responseData.plusOneCount !== undefined) updateObj.plusOneCount = responseData.plusOneCount;
    if (responseData.scheduleItems) updateObj.scheduleItems = responseData.scheduleItems;
    if (responseData.mealPreferences) updateObj.mealPreferences = responseData.mealPreferences;
    if (responseData.dietaryRestrictions) updateObj.dietaryRestrictions = responseData.dietaryRestrictions;
    if (responseData.attireChoices) updateObj.attireChoices = responseData.attireChoices;
    if (responseData.formResponses) updateObj.formResponses = responseData.formResponses;
    if (responseData.comments) updateObj.comments = responseData.comments;
    if (responseData.songRequests) updateObj.songRequests = responseData.songRequests;
    if (responseData.notificationSettings) updateObj.notificationSettings = responseData.notificationSettings;

    // Add tracking data if provided
    if (responseData.ipAddress) updateObj.ipAddress = responseData.ipAddress;
    if (responseData.userAgent) updateObj.userAgent = responseData.userAgent;
    if (responseData.submissionDevice) updateObj.submissionDevice = responseData.submissionDevice;

    return this.update(updateObj);
  };

  // Class methods
  RSVP.getAttendanceStatistics = function(eventId) {
    return this.findAll({
      where: { eventId: eventId },
      attributes: [
        'status',
        [sequelize.fn('COUNT', sequelize.col('id')), 'count'],
        [sequelize.fn('SUM', sequelize.col('plus_one_count')), 'plusOneCount']
      ],
      group: ['status']
    });
  };

  RSVP.findAttendees = function(eventId) {
    return this.findAll({
      where: {
        eventId: eventId,
        status: 'attending'
      },
      include: [
        { model: sequelize.models.Guest }
      ]
    });
  };

  RSVP.findByScheduleItem = function(eventId, scheduleItemId) {
    return this.findAll({
      where: {
        eventId: eventId,
        status: 'attending',
        scheduleItems: {
          [sequelize.Op.contains]: [scheduleItemId]
        }
      },
      include: [
        { model: sequelize.models.Guest }
      ]
    });
  };

  RSVP.countAttendees = function(eventId) {
    return this.findOne({
      where: {
        eventId: eventId,
        status: 'attending'
      },
      attributes: [
        [sequelize.fn('COUNT', sequelize.col('id')), 'attendeeCount'],
        [sequelize.fn('SUM', sequelize.col('plus_one_count')), 'plusOneCount']
      ],
      raw: true
    }).then(result => {
      const attendeeCount = parseInt(result.attendeeCount) || 0;
      const plusOneCount = parseInt(result.plusOneCount) || 0;
      return attendeeCount + plusOneCount;
    });
  };

  return RSVP;
};