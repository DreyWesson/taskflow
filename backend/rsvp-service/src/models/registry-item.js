/**
 * RegistryItem model
 * Represents gift registry items and monetary contributions
 */
const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('../config/database');

class RegistryItem extends Model {}

RegistryItem.init(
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
  },
  {
    sequelize,
    modelName: 'RegistryItem',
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
  },
);

module.exports = RegistryItem;