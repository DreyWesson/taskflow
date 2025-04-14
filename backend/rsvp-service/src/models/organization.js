/**
 * Enhanced Organization model (tenant)
 * Represents an organization that owns events, with additional settings
 */
module.exports = (sequelize, DataTypes) => {
  const Organization = sequelize.define('Organization', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      allowNull: false,
    },
    name: {
      type: DataTypes.STRING(255),
      allowNull: false,
      validate: {
        notEmpty: true,
      },
    },
    slug: {
      type: DataTypes.STRING(255),
      allowNull: false,
      unique: true,
      validate: {
        is: /^[a-z0-9-]+$/,
        notEmpty: true,
      },
    },
    email: {
      type: DataTypes.STRING(255),
      allowNull: false,
      validate: {
        isEmail: true,
      },
    },
    phone: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    website: {
      type: DataTypes.STRING(255),
      allowNull: true,
      validate: {
        isUrl: true,
      },
    },
    logoUrl: {
      type: DataTypes.STRING(1024),
      allowNull: true,
      field: 'logo_url',
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
      field: 'is_active',
    },
    // Organization-wide default theme settings
    defaultThemeSettings: {
      type: DataTypes.JSONB,
      allowNull: false,
      defaultValue: {
        theme: 'light',
        accentColor: '#6d28d9', // Default purple
        fontFamily: 'Inter, sans-serif',
        buttonStyle: 'rounded',
        animations: true,
      },
      field: 'default_theme_settings',
    },
    // Organization-wide settings and configuration
    settings: {
      type: DataTypes.JSONB,
      allowNull: false,
      defaultValue: {
        // Default settings for all events created by this organization
        events: {
          defaultVisibility: 'private',
          enableRSVP: true,
          enableQRCodes: true,
          enableRegistry: true,
        },
        // Admin and staff settings
        dashboard: {
          analyticsEnabled: true,
          defaultReportsPeriod: '30d',
          eventListLayout: 'card',
        },
        // Communication settings
        communications: {
          emailFooter: '',
          emailReplyTo: '',
          enableWhatsApp: false,
          enableSMS: false,
        },
        // Integration settings
        integrations: {},
      },
    },
    // Plan and subscription information
    plan: {
      type: DataTypes.STRING(50),
      allowNull: false,
      defaultValue: 'free',
    },
    planLimits: {
      type: DataTypes.JSONB,
      allowNull: false,
      field: 'plan_limits',
      defaultValue: {
        maxEvents: 10,
        maxGuestsPerEvent: 100,
        maxFileStorage: 1000, // MB
        features: ['basic'],
      },
    },
    subscriptionStatus: {
      type: DataTypes.ENUM('active', 'past_due', 'canceled', 'trialing'),
      allowNull: true,
      field: 'subscription_status',
    },
    // Extensibility
    metadata: {
      type: DataTypes.JSONB,
      allowNull: true,
    },
    // Timestamps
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
    tableName: 'organizations',
    timestamps: true,
    paranoid: true, // Enable soft deletion
    indexes: [
      {
        unique: true,
        fields: ['slug'],
      },
      {
        fields: ['email'],
      },
      {
        fields: ['plan'],
      },
      {
        fields: ['is_active'],
      },
      {
        fields: ['subscription_status'],
      },
    ],
  });

  // Define associations
  Organization.associate = function(models) {
    // Has many events
    Organization.hasMany(models.Event, {
      foreignKey: {
        name: 'organizationId',
        allowNull: false,
      },
      onDelete: 'CASCADE',
    });

    // Has many users
    Organization.hasMany(models.User, {
      foreignKey: {
        name: 'organizationId',
        allowNull: false,
      },
      onDelete: 'CASCADE',
    });

    // Has many staff preferences
    Organization.hasMany(models.StaffPreference, {
      foreignKey: {
        name: 'organizationId',
        allowNull: false,
      },
      onDelete: 'CASCADE',
    });

    // Has many QR codes
    Organization.hasMany(models.QRCode, {
      foreignKey: {
        name: 'organizationId',
        allowNull: false,
      },
      onDelete: 'CASCADE',
    });
  };

  // Instance methods
  Organization.prototype.isSubscriptionActive = function() {
    return this.subscriptionStatus === 'active' || this.subscriptionStatus === 'trialing';
  };

  Organization.prototype.getCurrentEventCount = function() {
    return models.Event.count({
      where: {
        organizationId: this.id,
        deletedAt: null
      }
    });
  };

  Organization.prototype.hasReachedEventLimit = function() {
    return this.getCurrentEventCount().then(count => {
      return count >= this.planLimits.maxEvents;
    });
  };

  Organization.prototype.getActiveDomain = function() {
    return this.slug ? `${this.slug}.yourdomain.com` : null;
  };

  Organization.prototype.getSetting = function(path) {
    if (!path || !this.settings) return null;
    
    const parts = path.split('.');
    let current = this.settings;
    
    for (const part of parts) {
      if (current[part] === undefined) return null;
      current = current[part];
    }
    
    return current;
  };

  // Class methods
  Organization.findBySlug = function(slug) {
    return this.findOne({
      where: { 
        slug: slug,
        isActive: true
      }
    });
  };

  Organization.findActiveOrganizations = function() {
    return this.findAll({
      where: { 
        isActive: true,
        subscriptionStatus: ['active', 'trialing']
      }
    });
  };

  return Organization;
};