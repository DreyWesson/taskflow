/**
 * QRCode model
 * Represents QR code metadata with reference to external QR service
 */
const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('../config/database');

class QRCode extends Model {}

QRCode.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      allowNull: false,
    },
    // Explicit tenant association
    organizationId: {
      type: DataTypes.UUID,
      allowNull: false,
      field: 'organization_id',
      references: {
        model: 'organizations',
        key: 'id',
      },
    },
    // Reference to external QR service
    qrServiceReference: {
      type: DataTypes.STRING(255),
      allowNull: false,
      field: 'qr_service_reference',
      comment: 'Reference ID in the QR service microservice',
    },
    // Can be associated with an event, schedule item, or guest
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
    guestId: {
      type: DataTypes.UUID,
      allowNull: true,
      field: 'guest_id',
      references: {
        model: 'guests',
        key: 'id',
      },
    },
    type: {
      type: DataTypes.ENUM('check-in', 'ticket', 'special-access', 'custom'),
      allowNull: false,
      defaultValue: 'check-in',
    },
    // Local reference to QR code image URL
    imageUrl: {
      type: DataTypes.STRING(1024),
      allowNull: true,
      field: 'image_url',
      comment: 'Cached URL of QR code image from QR service',
    },
    // Public code (if different from internal reference)
    publicCode: {
      type: DataTypes.STRING(255),
      allowNull: true,
      field: 'public_code',
      comment: 'Public-facing code that may be shown to users',
    },
    // Minimal metadata cached from QR service
    data: {
      type: DataTypes.JSONB,
      allowNull: false,
      defaultValue: {},
      comment: 'Essential data about the QR code (cached from QR service)',
    },
    settings: {
      type: DataTypes.JSONB,
      allowNull: false,
      defaultValue: {
        includeGuestName: true,
        includeEventDetails: true,
        allowMultipleScan: false,
      },
    },
    status: {
      type: DataTypes.ENUM('active', 'revoked', 'expired'),
      allowNull: false,
      defaultValue: 'active',
    },
    expiresAt: {
      type: DataTypes.DATE,
      allowNull: true,
      field: 'expires_at',
    },
    // Last scan information (cached)
    lastScan: {
      type: DataTypes.JSONB,
      allowNull: true,
      field: 'last_scan',
      comment: 'Information about the most recent scan',
    },
    scanCount: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
      field: 'scan_count',
      comment: 'Number of times QR code has been scanned',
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
    modelName: 'QRCode',
    tableName: 'qr_codes',
    timestamps: true,
    paranoid: true,
    indexes: [
      {
        unique: true,
        fields: ['qr_service_reference'],
      },
      {
        fields: ['organization_id'],
      },
      {
        fields: ['event_id'],
      },
      {
        fields: ['schedule_item_id'],
      },
      {
        fields: ['guest_id'],
      },
      {
        fields: ['type'],
      },
      {
        fields: ['status'],
      },
      {
        fields: ['public_code'],
      },
    ],
  },
);

module.exports = QRCode;