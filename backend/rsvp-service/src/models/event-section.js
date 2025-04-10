/**
 * EventSection model
 * Represents different information sections for an event
 * (accommodations, registry, transportation, attractions, FAQ, etc.)
 */
const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('../config/database');

class EventSection extends Model {}

EventSection.init(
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
  },
  {
    sequelize,
    modelName: 'EventSection',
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
  },
);

module.exports = EventSection;