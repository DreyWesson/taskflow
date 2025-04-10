/**
 * StaffPreference model
 * Represents individual staff UI preferences and settings
 */
const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('../config/database');

class StaffPreference extends Model {}

StaffPreference.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      allowNull: false,
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
      field: 'user_id',
      references: {
        model: 'users', // You would need a User model
        key: 'id',
      },
      unique: true, // One preference record per user
    },
    organizationId: {
      type: DataTypes.UUID,
      allowNull: false,
      field: 'organization_id',
      references: {
        model: 'organizations',
        key: 'id',
      },
    },
    // Theme preferences
    theme: {
      type: DataTypes.ENUM('light', 'dark', 'system'),
      allowNull: false,
      defaultValue: 'system',
    },
    accentColor: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: 'accent_color',
    },
    fontSize: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: 'font_size',
    },
    // Dashboard preferences
    dashboardLayout: {
      type: DataTypes.JSONB,
      allowNull: true,
      field: 'dashboard_layout',
      comment: 'Configuration of dashboard widgets and layout',
    },
    defaultView: {
      type: DataTypes.STRING(50),
      allowNull: true,
      field: 'default_view',
      comment: 'Default landing page or view',
    },
    // Notification preferences
    notifications: {
      type: DataTypes.JSONB,
      allowNull: false,
      defaultValue: {
        email: true,
        inApp: true,
        push: false,
        sms: false,
      },
    },
    // Language preference
    language: {
      type: DataTypes.STRING(10),
      allowNull: true,
      defaultValue: 'en',
    },
    // Time format preference 
    timeFormat: {
      type: DataTypes.ENUM('12h', '24h'),
      allowNull: false,
      defaultValue: '12h',
      field: 'time_format',
    },
    dateFormat: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: 'date_format',
      defaultValue: 'MM/DD/YYYY',
    },
    // Additional preferences
    settings: {
      type: DataTypes.JSONB,
      allowNull: true,
      defaultValue: {},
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
  },
  {
    sequelize,
    modelName: 'StaffPreference',
    tableName: 'staff_preferences',
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ['user_id'],
      },
      {
        fields: ['organization_id'],
      },
    ],
  },
);

module.exports = StaffPreference;