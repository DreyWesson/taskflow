module.exports = (sequelize, DataTypes) => {
  const EventImage = sequelize.define('EventImage', {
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
    url: {
      type: DataTypes.STRING(1024),
      allowNull: false,
      validate: {
        isUrl: true,
      },
    },
    caption: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    type: {
      type: DataTypes.ENUM('cover', 'gallery', 'background', 'other'),
      allowNull: false,
      defaultValue: 'other',
    },
    order: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    width: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    height: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    alt: {
      type: DataTypes.STRING(255),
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
    deletedAt: {
      type: DataTypes.DATE,
      allowNull: true,
      field: 'deleted_at',
    },
  }, {
    tableName: 'event_images',
    timestamps: true,
    paranoid: true,
    indexes: [
      {
        fields: ['event_id'],
      },
      {
        fields: ['type', 'order'],
      },
    ],
  });

  // Define associations
  EventImage.associate = function(models) {
    // Belongs to an event
    EventImage.belongsTo(models.Event, {
      foreignKey: 'eventId',
    });
  };

  // Instance methods
  EventImage.prototype.getImageDimensions = function() {
    return {
      width: this.width,
      height: this.height,
      aspectRatio: this.width && this.height ? this.width / this.height : null
    };
  };

  EventImage.prototype.getAspectRatio = function() {
    if (!this.width || !this.height) return null;
    return this.width / this.height;
  };

  // Class methods
  EventImage.findCoverImage = function(eventId) {
    return this.findOne({
      where: {
        eventId: eventId,
        type: 'cover'
      },
      order: [['order', 'ASC']]
    });
  };

  EventImage.findGalleryImages = function(eventId) {
    return this.findAll({
      where: {
        eventId: eventId,
        type: 'gallery'
      },
      order: [['order', 'ASC']]
    });
  };

  return EventImage;
};