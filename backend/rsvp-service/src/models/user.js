/**
 * User model
 * Represents admin users and staff members who can access the system
 */
const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('../config/database');

class User extends Model {}

User.init(
  {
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
  },
  {
    sequelize,
    modelName: 'User',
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
  },
);

module.exports = User;