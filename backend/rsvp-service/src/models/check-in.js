/**
 * CheckIn model
 * Represents attendance tracking for guests at events and schedule items
 */
module.exports = (sequelize, DataTypes) => {
  const CheckIn = sequelize.define('CheckIn', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      allowNull: false,
    },
    // Required associations
    guestId: {
      type: DataTypes.UUID,
      allowNull: false,
      field: 'guest_id',
      references: {
        model: 'guests',
        key: 'id',
      },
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
    // Optional association to a specific schedule item
    scheduleItemId: {
      type: DataTypes.UUID,
      allowNull: true,
      field: 'schedule_item_id',
      references: {
        model: 'schedule_items',
        key: 'id',
      },
    },
    // Optional reference to the QR code that was scanned
    qrCodeId: {
      type: DataTypes.UUID,
      allowNull: true,
      field: 'qr_code_id',
      references: {
        model: 'qr_codes',
        key: 'id',
      },
    },
    // Check-in details
    checkInTime: {
      type: DataTypes.DATE,
      allowNull: false,
      field: 'check_in_time',
    },
    checkInMethod: {
      type: DataTypes.ENUM('qr_scan', 'manual', 'auto'),
      allowNull: false,
      defaultValue: 'manual',
      field: 'check_in_method',
    },
    status: {
      type: DataTypes.ENUM('checked_in', 'checked_out', 'no_show'),
      allowNull: false,
      defaultValue: 'checked_in',
    },
    // Who performed the check-in
    performedBy: {
      type: DataTypes.UUID,
      allowNull: true,
      field: 'performed_by',
      comment: 'ID of the user who performed the check-in',
    },
    performedByName: {
      type: DataTypes.STRING(255),
      allowNull: true,
      field: 'performed_by_name',
      comment: 'Name of the user who performed the check-in',
    },
    // Location and device information
    location: {
      type: DataTypes.JSONB,
      allowNull: true,
      comment: 'Location data such as coordinates or area name',
    },
    deviceInfo: {
      type: DataTypes.JSONB,
      allowNull: true,
      field: 'device_info',
      comment: 'Device details of the scanner',
    },
    // Additional notes or metadata
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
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
  }, {
    tableName: 'check_ins',
    timestamps: true,
    paranoid: false, // No soft deletion for check-in records
    indexes: [
      {
        fields: ['guest_id', 'event_id', 'schedule_item_id'],
      },
      {
        fields: ['check_in_time'],
      },
      {
        fields: ['guest_id'],
      },
      {
        fields: ['event_id'],
      },
      {
        fields: ['schedule_item_id'],
      },
      {
        fields: ['qr_code_id'],
      },
      {
        fields: ['status'],
      },
      {
        fields: ['check_in_method'],
      },
    ],
  });

  // Define associations
  CheckIn.associate = function(models) {
    // Belongs to a guest
    CheckIn.belongsTo(models.Guest, {
      foreignKey: 'guestId',
    });

    // Belongs to an event
    CheckIn.belongsTo(models.Event, {
      foreignKey: 'eventId',
    });

    // Belongs to a schedule item (optional)
    CheckIn.belongsTo(models.ScheduleItem, {
      foreignKey: 'scheduleItemId',
    });

    // Belongs to a QR code (optional)
    CheckIn.belongsTo(models.QRCode, {
      foreignKey: 'qrCodeId',
    });
  };

  // Add any instance methods
  CheckIn.prototype.isRecentCheckIn = function() {
    const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
    return new Date(this.checkInTime) > twentyFourHoursAgo;
  };

  // Add any class methods
  CheckIn.findRecentCheckInsForEvent = function(eventId) {
    const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
    return this.findAll({
      where: {
        eventId: eventId,
        checkInTime: {
          [sequelize.Op.gte]: twentyFourHoursAgo
        }
      },
      order: [['checkInTime', 'DESC']]
    });
  };

  return CheckIn;
};