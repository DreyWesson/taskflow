
/**
 * EventSection model
 * Represents different information sections for an event
 * (accommodations, registry, transportation, attractions, FAQ, etc.)
 */
module.exports = (sequelize, DataTypes) => {
  const EventSection = sequelize.define('EventSection', {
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
    type: {
      type: DataTypes.ENUM(
        'accommodations',
        'registry',
        'transportation',
        'attractions',
        'faq',
        'custom'
      ),
      allowNull: false,
    },
    title: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    order: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    isEnabled: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
      field: 'is_enabled',
    },
    content: {
      type: DataTypes.JSONB,
      allowNull: false,
      defaultValue: {},
      comment: 'Content structure varies based on section type',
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
    tableName: 'event_sections',
    timestamps: true,
    paranoid: true,
    indexes: [
      {
        fields: ['event_id'],
      },
      {
        fields: ['event_id', 'type'],
      },
      {
        fields: ['event_id', 'order'],
      },
      {
        fields: ['is_enabled'],
      },
    ],
  });

  // Define associations
  EventSection.associate = function(models) {
    // Belongs to an event
    EventSection.belongsTo(models.Event, {
      foreignKey: 'eventId',
    });
  };

  // Add instance methods if needed
  EventSection.prototype.getFormattedContent = function() {
    // Example instance method to format content based on section type
    switch(this.type) {
      case 'faq':
        return Array.isArray(this.content.questions) 
          ? this.content.questions.map(q => ({
              question: q.question,
              answer: q.answer
            }))
          : [];
      case 'accommodations':
        return {
          hotels: this.content.hotels || [],
          additionalInfo: this.content.additionalInfo
        };
      default:
        return this.content;
    }
  };

  // Add class methods if needed
  EventSection.findByEventAndType = function(eventId, type) {
    return this.findOne({
      where: {
        eventId: eventId,
        type: type,
        isEnabled: true
      }
    });
  };

  EventSection.findOrderedSectionsByEvent = function(eventId) {
    return this.findAll({
      where: {
        eventId: eventId,
        isEnabled: true
      },
      order: [['order', 'ASC']]
    });
  };

  return EventSection;
};