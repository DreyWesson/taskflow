/**
 * RegistryItem model
 * Represents gift registry items and monetary contributions
 */
module.exports = (sequelize, DataTypes) => {
  const RegistryItem = sequelize.define('RegistryItem', {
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
      type: DataTypes.ENUM('gift', 'monetary', 'experience'),
      allowNull: false,
      defaultValue: 'gift',
    },
    category: {
      type: DataTypes.STRING(100),
      allowNull: true,
      comment: 'e.g., Kitchen, Bedding, Honeymoon',
    },
    name: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    imageUrl: {
      type: DataTypes.STRING(1024),
      allowNull: true,
      field: 'image_url',
    },
    // For gift items
    price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
    },
    currency: {
      type: DataTypes.STRING(3),
      allowNull: true,
      defaultValue: 'USD',
    },
    quantity: {
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue: 1,
    },
    quantityFulfilled: {
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue: 0,
      field: 'quantity_fulfilled',
    },
    priority: {
      type: DataTypes.ENUM('high', 'medium', 'low'),
      allowNull: true,
    },
    // For monetary contributions
    targetAmount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
      field: 'target_amount',
    },
    currentAmount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
      field: 'current_amount',
      defaultValue: 0,
    },
    // External links
    externalUrl: {
      type: DataTypes.STRING(1024),
      allowNull: true,
      field: 'external_url',
      comment: 'Link to the product or store',
    },
    registrySource: {
      type: DataTypes.STRING(100),
      allowNull: true,
      field: 'registry_source',
      comment: 'e.g., Amazon, Target, Zola',
    },
    // Status
    status: {
      type: DataTypes.ENUM('available', 'partially_fulfilled', 'fulfilled', 'removed'),
      allowNull: false,
      defaultValue: 'available',
    },
    isVisible: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
      field: 'is_visible',
    },
    // Payment information for monetary contributions
    paymentInfo: {
      type: DataTypes.JSONB,
      allowNull: true,
      field: 'payment_info',
      comment: 'Payment methods and account details',
    },
    // Contributions tracking
    contributions: {
      type: DataTypes.JSONB,
      allowNull: true,
      defaultValue: [],
      comment: 'Array of contribution details (guest, amount, date)',
    },
    // Additional data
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
    tableName: 'registry_items',
    timestamps: true,
    paranoid: true,
    indexes: [
      {
        fields: ['event_id'],
      },
      {
        fields: ['type'],
      },
      {
        fields: ['category'],
      },
      {
        fields: ['status'],
      },
      {
        fields: ['is_visible'],
      },
    ],
  });

  // Define associations
  RegistryItem.associate = function(models) {
    // Belongs to an event
    RegistryItem.belongsTo(models.Event, {
      foreignKey: 'eventId',
    });
  };

  // Instance methods
  RegistryItem.prototype.isAvailable = function() {
    return this.status === 'available' || 
           (this.status === 'partially_fulfilled' && this.quantityFulfilled < this.quantity);
  };

  RegistryItem.prototype.calculateFulfillmentPercentage = function() {
    if (this.type === 'gift' && this.quantity > 0) {
      return (this.quantityFulfilled / this.quantity) * 100;
    } else if (this.type === 'monetary' && this.targetAmount > 0) {
      return (this.currentAmount / this.targetAmount) * 100;
    }
    return 0;
  };

  RegistryItem.prototype.addContribution = function(contributionData) {
    const contributions = this.contributions || [];
    const newContribution = {
      ...contributionData,
      timestamp: new Date(),
      id: require('crypto').randomUUID()
    };
    
    contributions.push(newContribution);
    
    // Update fulfilled quantities or amounts
    if (this.type === 'gift' && contributionData.quantity) {
      this.quantityFulfilled = (this.quantityFulfilled || 0) + contributionData.quantity;
      
      // Update status based on fulfillment
      if (this.quantityFulfilled >= this.quantity) {
        this.status = 'fulfilled';
      } else if (this.quantityFulfilled > 0) {
        this.status = 'partially_fulfilled';
      }
    } else if (this.type === 'monetary' && contributionData.amount) {
      this.currentAmount = (this.currentAmount || 0) + parseFloat(contributionData.amount);
      
      // Update status based on fulfillment
      if (this.targetAmount && this.currentAmount >= this.targetAmount) {
        this.status = 'fulfilled';
      } else if (this.currentAmount > 0) {
        this.status = 'partially_fulfilled';
      }
    }
    
    return this.update({ 
      contributions: contributions,
      quantityFulfilled: this.quantityFulfilled,
      currentAmount: this.currentAmount,
      status: this.status
    });
  };

  // Class methods
  RegistryItem.findByCategory = function(eventId, category) {
    return this.findAll({
      where: {
        eventId: eventId,
        category: category,
        isVisible: true
      },
      order: [
        ['priority', 'ASC'],
        ['name', 'ASC']
      ]
    });
  };

  RegistryItem.findUnfulfilledItems = function(eventId) {
    return this.findAll({
      where: {
        eventId: eventId,
        status: ['available', 'partially_fulfilled'],
        isVisible: true
      }
    });
  };

  RegistryItem.getRegistryStatistics = function(eventId) {
    return this.findAll({
      where: {
        eventId: eventId
      },
      attributes: [
        'type',
        [sequelize.fn('COUNT', sequelize.col('id')), 'count'],
        [sequelize.fn('SUM', sequelize.col('current_amount')), 'totalContributed'],
        [sequelize.fn('SUM', sequelize.col('target_amount')), 'totalTargeted']
      ],
      group: ['type']
    });
  };

  return RegistryItem;
};