/**
 * Attire model
 * Represents dress code options for events (including Aso-ebi for Nigerian weddings)
 */
module.exports = (sequelize, DataTypes) => {
  const Attire = sequelize.define('Attire', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      allowNull: false,
    },
    // Can be associated with an event or a specific schedule item
    eventId: {
      type: DataTypes.UUID,
      allowNull: true,
      field: 'event_id',
      references: {
        model: 'events',
        key: 'id',
      },
    },
    scheduleItemId: {
      type: DataTypes.UUID,
      allowNull: true,
      field: 'schedule_item_id',
      references: {
        model: 'schedule_items',
        key: 'id',
      },
    },
    title: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    orderDeadline: {
      type: DataTypes.DATE,
      allowNull: true,
      field: 'order_deadline',
    },
    isRequired: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
      field: 'is_required',
    },
    // Array of dress code options
    dressCodeOptions: {
      type: DataTypes.JSONB,
      allowNull: false,
      defaultValue: [],
      field: 'dress_code_options',
      comment: 'Array of dress code options with details',
    },
    // For Nigerian weddings: Aso-ebi specific fields
    isAsoEbi: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
      field: 'is_aso_ebi',
    },
    vendorContact: {
      type: DataTypes.JSONB,
      allowNull: true,
      field: 'vendor_contact',
      comment: 'Contact details for the fabric vendor',
    },
    orderProcess: {
      type: DataTypes.TEXT,
      allowNull: true,
      field: 'order_process',
      comment: 'Instructions on how to order the fabric',
    },
    paymentOptions: {
      type: DataTypes.JSONB,
      allowNull: true,
      field: 'payment_options',
      comment: 'Payment methods and details for fabric orders',
    },
    // General settings
    settings: {
      type: DataTypes.JSONB,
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
    tableName: 'attires',
    timestamps: true,
    paranoid: true,
    indexes: [
      {
        fields: ['event_id'],
      },
      {
        fields: ['schedule_item_id'],
      },
      {
        fields: ['is_aso_ebi'],
      },
      {
        fields: ['order_deadline'],
      },
    ],
  });

  // Define associations
  Attire.associate = function(models) {
    // Belongs to an event (optional)
    Attire.belongsTo(models.Event, {
      foreignKey: 'eventId',
    });

    // Belongs to a schedule item (optional)
    Attire.belongsTo(models.ScheduleItem, {
      foreignKey: 'scheduleItemId',
    });
  };

  // Example of adding instance methods
  Attire.prototype.isOrderDeadlinePast = function() {
    if (!this.orderDeadline) return false;
    return new Date() > new Date(this.orderDeadline);
  };

  // Example of adding a class method
  Attire.findByEventAndType = function(eventId, isAsoEbi) {
    return this.findAll({
      where: {
        eventId: eventId,
        isAsoEbi: isAsoEbi
      }
    });
  };

  return Attire;
};