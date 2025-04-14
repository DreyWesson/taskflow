/**
 * QRCode model
 * Represents QR code metadata with reference to external QR service
 */
module.exports = (sequelize, DataTypes) => {
  const QRCode = sequelize.define('QRCode', {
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
  }, {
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
  });

  // Define associations
  QRCode.associate = function(models) {
    // Belongs to an organization
    QRCode.belongsTo(models.Organization, {
      foreignKey: 'organizationId',
    });
    
    // Belongs to an event (optional)
    QRCode.belongsTo(models.Event, {
      foreignKey: 'eventId',
    });
    
    // Belongs to a schedule item (optional)
    QRCode.belongsTo(models.ScheduleItem, {
      foreignKey: 'scheduleItemId',
    });
    
    // Belongs to a guest (optional)
    QRCode.belongsTo(models.Guest, {
      foreignKey: 'guestId',
    });
    
    // Has many check-ins
    QRCode.hasMany(models.CheckIn, {
      foreignKey: {
        name: 'qrCodeId',
        allowNull: true,
      },
      onDelete: 'SET NULL',
    });
  };

  // Instance methods
  QRCode.prototype.isExpired = function() {
    if (!this.expiresAt) return false;
    return new Date() > new Date(this.expiresAt);
  };

  QRCode.prototype.isActive = function() {
    return this.status === 'active' && !this.isExpired();
  };

  QRCode.prototype.recordScan = function(scanData) {
    this.lastScan = {
      ...scanData,
      timestamp: new Date()
    };
    this.scanCount += 1;
    return this.save();
  };

  // Class methods
  QRCode.findActiveByPublicCode = function(publicCode) {
    return this.findOne({
      where: {
        publicCode: publicCode,
        status: 'active',
        expiresAt: {
          [sequelize.Op.or]: [
            null,
            { [sequelize.Op.gt]: new Date() }
          ]
        }
      }
    });
  };

  QRCode.findGuestQRCodes = function(guestId) {
    return this.findAll({
      where: {
        guestId: guestId,
        status: 'active'
      }
    });
  };

  QRCode.revokeAllForEvent = function(eventId) {
    return this.update(
      { status: 'revoked' },
      { 
        where: { 
          eventId: eventId,
          status: 'active'
        } 
      }
    );
  };

  return QRCode;
};