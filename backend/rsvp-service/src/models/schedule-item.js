/**
 * ScheduleItem model
 * Represents individual scheduled events/activities within the main event
 */
module.exports = (sequelize, DataTypes) => {
  const ScheduleItem = sequelize.define('ScheduleItem', {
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
    title: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    date: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    formattedDate: {
      type: DataTypes.STRING(100),
      allowNull: true,
      field: 'formatted_date',
    },
    startTime: {
      type: DataTypes.STRING(10), // "HH:MM" format
      allowNull: true,
      field: 'start_time',
    },
    endTime: {
      type: DataTypes.STRING(10), // "HH:MM" format
      allowNull: true,
      field: 'end_time',
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    locationName: {
      type: DataTypes.STRING(255),
      allowNull: true,
      field: 'location_name',
    },
    locationAddress: {
      type: DataTypes.STRING(1024),
      allowNull: true,
      field: 'location_address',
    },
    locationCoordinates: {
      type: DataTypes.JSONB,
      allowNull: true,
      field: 'location_coordinates',
    },
    order: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    attire: {
      type: DataTypes.JSONB,
      allowNull: true,
      defaultValue: null,
    },
    qrCode: {
      type: DataTypes.JSONB,
      allowNull: true,
      field: 'qr_code',
      defaultValue: null,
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
  }, {
    tableName: 'schedule_items',
    timestamps: true,
    paranoid: true,
    indexes: [
      {
        fields: ['event_id'],
      },
      {
        fields: ['date'],
      },
      {
        fields: ['event_id', 'order'],
      },
    ],
  });

  // Define associations
  ScheduleItem.associate = function(models) {
    // Belongs to an event
    ScheduleItem.belongsTo(models.Event, {
      foreignKey: 'eventId',
    });

    // Has many Attire items
    ScheduleItem.hasMany(models.Attire, {
      foreignKey: {
        name: 'scheduleItemId',
        allowNull: true,
      },
      onDelete: 'CASCADE',
    });

    // Has many QR codes
    ScheduleItem.hasMany(models.QRCode, {
      foreignKey: {
        name: 'scheduleItemId',
        allowNull: true,
      },
      onDelete: 'CASCADE',
    });

    // Has many check-ins
    ScheduleItem.hasMany(models.CheckIn, {
      foreignKey: {
        name: 'scheduleItemId',
        allowNull: true,
      },
      onDelete: 'CASCADE',
    });
  };

  // Instance methods
  ScheduleItem.prototype.formatTimeRange = function() {
    if (!this.startTime) return null;
    
    if (this.endTime) {
      return `${this.startTime} - ${this.endTime}`;
    }
    
    return this.startTime;
  };

  ScheduleItem.prototype.getFullAddress = function() {
    if (!this.locationName && !this.locationAddress) return null;
    
    if (this.locationName && this.locationAddress) {
      return `${this.locationName}, ${this.locationAddress}`;
    }
    
    return this.locationName || this.locationAddress;
  };

  ScheduleItem.prototype.getMapUrl = function() {
    if (this.locationCoordinates && this.locationCoordinates.latitude && this.locationCoordinates.longitude) {
      return `https://maps.google.com/?q=${this.locationCoordinates.latitude},${this.locationCoordinates.longitude}`;
    }
    
    if (this.locationAddress) {
      return `https://maps.google.com/?q=${encodeURIComponent(this.locationAddress)}`;
    }
    
    return null;
  };

  ScheduleItem.prototype.getDuration = function() {
    if (!this.startTime || !this.endTime) return null;
    
    // Parse times assuming HH:MM format
    const [startHour, startMinute] = this.startTime.split(':').map(Number);
    const [endHour, endMinute] = this.endTime.split(':').map(Number);
    
    // Calculate total minutes
    const startTotalMinutes = startHour * 60 + startMinute;
    const endTotalMinutes = endHour * 60 + endMinute;
    let durationMinutes = endTotalMinutes - startTotalMinutes;
    
    // Handle case where end time is on the next day
    if (durationMinutes < 0) {
      durationMinutes += 24 * 60;
    }
    
    const hours = Math.floor(durationMinutes / 60);
    const minutes = durationMinutes % 60;
    
    if (hours === 0) {
      return `${minutes} minutes`;
    } else if (minutes === 0) {
      return `${hours} hour${hours > 1 ? 's' : ''}`;
    } else {
      return `${hours} hour${hours > 1 ? 's' : ''} ${minutes} minute${minutes > 1 ? 's' : ''}`;
    }
  };

  // Class methods
  ScheduleItem.findByEventOrdered = function(eventId) {
    return this.findAll({
      where: { eventId: eventId },
      order: [
        ['date', 'ASC'],
        ['startTime', 'ASC'],
        ['order', 'ASC']
      ]
    });
  };

  ScheduleItem.findUpcoming = function(eventId) {
    const now = new Date();
    
    return this.findAll({
      where: {
        eventId: eventId,
        date: {
          [sequelize.Op.gte]: now
        }
      },
      order: [
        ['date', 'ASC'],
        ['startTime', 'ASC']
      ],
      limit: 5
    });
  };

  ScheduleItem.getEventScheduleByDay = function(eventId) {
    return this.findAll({
      where: { eventId: eventId },
      order: [
        ['date', 'ASC'],
        ['startTime', 'ASC'],
        ['order', 'ASC']
      ]
    }).then(items => {
      // Group schedule items by date
      const scheduleByDay = {};
      
      items.forEach(item => {
        // Format date as string for grouping (YYYY-MM-DD)
        const dateStr = item.date ? new Date(item.date).toISOString().split('T')[0] : 'No Date';
        
        if (!scheduleByDay[dateStr]) {
          scheduleByDay[dateStr] = [];
        }
        
        scheduleByDay[dateStr].push(item);
      });
      
      return scheduleByDay;
    });
  };

  return ScheduleItem;
};