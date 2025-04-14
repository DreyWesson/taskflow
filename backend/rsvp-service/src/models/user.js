
/**
 * User model
 * Represents admin users and staff members who can access the system
 */
module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define('User', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      allowNull: false,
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
    email: {
      type: DataTypes.STRING(255),
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true,
      },
    },
    passwordHash: {
      type: DataTypes.STRING(1024),
      allowNull: true, // Allow null for OAuth users
      field: 'password_hash',
    },
    firstName: {
      type: DataTypes.STRING(255),
      allowNull: true,
      field: 'first_name',
    },
    lastName: {
      type: DataTypes.STRING(255),
      allowNull: true,
      field: 'last_name',
    },
    fullName: {
      type: DataTypes.VIRTUAL,
      get() {
        if (this.firstName && this.lastName) {
          return `${this.firstName} ${this.lastName}`;
        }
        if (this.firstName) return this.firstName;
        if (this.lastName) return this.lastName;
        return null;
      },
    },
    phone: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    profileImageUrl: {
      type: DataTypes.STRING(1024),
      allowNull: true,
      field: 'profile_image_url',
    },
    role: {
      type: DataTypes.ENUM('owner', 'admin', 'manager', 'staff', 'guest'),
      allowNull: false,
      defaultValue: 'staff',
    },
    status: {
      type: DataTypes.ENUM('active', 'invited', 'disabled'),
      allowNull: false,
      defaultValue: 'invited',
    },
    permissions: {
      type: DataTypes.JSONB,
      allowNull: false,
      defaultValue: {},
      comment: 'Custom permissions beyond role-based access',
    },
    lastLoginAt: {
      type: DataTypes.DATE,
      allowNull: true,
      field: 'last_login_at',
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
    tableName: 'users',
    timestamps: true,
    paranoid: true,
    indexes: [
      {
        unique: true,
        fields: ['email'],
      },
      {
        fields: ['organization_id'],
      },
      {
        fields: ['role'],
      },
      {
        fields: ['status'],
      },
    ],
  });

  // Define associations
  User.associate = function(models) {
    // Belongs to an organization
    User.belongsTo(models.Organization, {
      foreignKey: 'organizationId',
    });
    
    // Has one staff preference
    User.hasOne(models.StaffPreference, {
      foreignKey: {
        name: 'userId',
        allowNull: false,
      },
      onDelete: 'CASCADE',
    });
  };

  // Instance methods
  User.prototype.getDisplayName = function() {
    return this.fullName || this.email.split('@')[0];
  };

  User.prototype.isActive = function() {
    return this.status === 'active';
  };

  User.prototype.isOwnerOrAdmin = function() {
    return this.role === 'owner' || this.role === 'admin';
  };

  User.prototype.hasPermission = function(permissionKey) {
    // Role-based shortcuts
    if (this.role === 'owner') return true;
    
    const rolePermissions = {
      admin: ['manage_users', 'manage_events', 'manage_guests', 'view_analytics', 'manage_settings'],
      manager: ['manage_events', 'manage_guests', 'view_analytics'],
      staff: ['view_events', 'view_guests'],
      guest: []
    };
    
    // Check custom permissions first
    if (this.permissions && this.permissions[permissionKey] === true) {
      return true;
    }
    
    // Then fall back to role-based permissions
    return rolePermissions[this.role]?.includes(permissionKey) || false;
  };

  User.prototype.recordLogin = function() {
    this.lastLoginAt = new Date();
    return this.save();
  };

  User.prototype.activate = function() {
    this.status = 'active';
    return this.save();
  };

  User.prototype.disable = function() {
    this.status = 'disabled';
    return this.save();
  };

  // Class methods
  User.findByEmail = function(email) {
    return this.findOne({
      where: { 
        email: email 
      }
    });
  };

  User.findStaffByOrganization = function(organizationId) {
    return this.findAll({
      where: {
        organizationId: organizationId,
        role: ['owner', 'admin', 'manager', 'staff'],
        status: 'active'
      },
      order: [
        [sequelize.fn('FIELD', sequelize.col('role'), 'owner', 'admin', 'manager', 'staff'), 'ASC'],
        ['last_name', 'ASC'],
        ['first_name', 'ASC']
      ]
    });
  };

  User.countByRole = function(organizationId) {
    return this.findAll({
      where: {
        organizationId: organizationId,
        status: 'active'
      },
      attributes: [
        'role',
        [sequelize.fn('COUNT', sequelize.col('id')), 'count']
      ],
      group: ['role']
    });
  };

  return User;
};