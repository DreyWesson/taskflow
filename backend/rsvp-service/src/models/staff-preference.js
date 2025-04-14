/**
 * StaffPreference model
 * Represents individual staff UI preferences and settings
 */
module.exports = (sequelize, DataTypes) => {
  const StaffPreference = sequelize.define('StaffPreference', {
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
  }, {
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
  });

  // Define associations
  StaffPreference.associate = function(models) {
    // Belongs to a user
    StaffPreference.belongsTo(models.User, {
      foreignKey: 'userId',
    });
    
    // Belongs to an organization
    StaffPreference.belongsTo(models.Organization, {
      foreignKey: 'organizationId',
    });
  };

  // Instance methods
  StaffPreference.prototype.getFormattedDateTime = function(date) {
    if (!date) return null;
    
    const dateObj = new Date(date);
    
    try {
      // Simple implementation - in a real app, use a library like date-fns or moment
      let formattedDate;
      switch (this.dateFormat) {
        case 'DD/MM/YYYY':
          formattedDate = `${dateObj.getDate().toString().padStart(2, '0')}/${(dateObj.getMonth() + 1).toString().padStart(2, '0')}/${dateObj.getFullYear()}`;
          break;
        case 'YYYY-MM-DD':
          formattedDate = `${dateObj.getFullYear()}-${(dateObj.getMonth() + 1).toString().padStart(2, '0')}-${dateObj.getDate().toString().padStart(2, '0')}`;
          break;
        default: // MM/DD/YYYY
          formattedDate = `${(dateObj.getMonth() + 1).toString().padStart(2, '0')}/${dateObj.getDate().toString().padStart(2, '0')}/${dateObj.getFullYear()}`;
      }
      
      // Format time according to preference
      let formattedTime;
      const hours = dateObj.getHours();
      const minutes = dateObj.getMinutes().toString().padStart(2, '0');
      
      if (this.timeFormat === '24h') {
        formattedTime = `${hours.toString().padStart(2, '0')}:${minutes}`;
      } else {
        const period = hours >= 12 ? 'PM' : 'AM';
        const hours12 = hours % 12 || 12;
        formattedTime = `${hours12}:${minutes} ${period}`;
      }
      
      return `${formattedDate} ${formattedTime}`;
    } catch (error) {
      return date.toString();
    }
  };

  StaffPreference.prototype.updateNotificationChannel = function(channel, enabled) {
    if (!this.notifications) {
      this.notifications = {
        email: false,
        inApp: false,
        push: false,
        sms: false,
      };
    }
    
    this.notifications[channel] = enabled;
    return this.save();
  };

  StaffPreference.prototype.setDashboardWidget = function(widgetId, config) {
    if (!this.dashboardLayout) {
      this.dashboardLayout = { widgets: {} };
    }
    
    if (!this.dashboardLayout.widgets) {
      this.dashboardLayout.widgets = {};
    }
    
    this.dashboardLayout.widgets[widgetId] = {
      ...this.dashboardLayout.widgets[widgetId],
      ...config
    };
    
    return this.save();
  };

  // Class methods
  StaffPreference.findOrCreateDefault = function(userId, organizationId) {
    return this.findOne({
      where: { userId: userId }
    }).then(preference => {
      if (preference) return preference;
      
      return this.create({
        userId: userId,
        organizationId: organizationId,
        // Default values are already set in the model definition
      });
    });
  };

  StaffPreference.applyOrganizationDefaults = function(organizationId, defaultSettings) {
    return this.update(
      defaultSettings,
      {
        where: {
          organizationId: organizationId,
          // Only apply to preferences that haven't been customized
          updatedAt: {
            [sequelize.Op.eq]: sequelize.col('createdAt')
          }
        }
      }
    );
  };

  return StaffPreference;
};