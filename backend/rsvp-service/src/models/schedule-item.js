/**
 * ScheduleItem model
 * Represents individual scheduled events/activities within the main event
 */
const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('../config/database');

class ScheduleItem extends Model {}

ScheduleItem.init(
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
  },
  {
    sequelize,
    modelName: 'ScheduleItem',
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
  },
);

module.exports = ScheduleItem;