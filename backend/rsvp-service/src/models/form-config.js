/**
 * FormConfig model
 * Represents the configuration for event RSVP forms
 */
const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('../config/database');

class FormConfig extends Model {}

FormConfig.init(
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
    version: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1,
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
      field: 'is_active',
    },
    /**
     * Configuration for the form steps and fields
     * Structure:
     * {
     *   steps: [
     *     {
     *       id: string,
     *       title: string,
     *       conditionalDisplay: { field: string, value: any },
     *       fields: [
     *         {
     *           id: string,
     *           type: string,
     *           label: string,
     *           placeholder: string,
     *           required: boolean,
     *           options: array,
     *           defaultValue: any,
     *           conditionalDisplay: { field: string, value: any },
     *           ...
     *         }
     *       ]
     *     }
     *   ],
     *   subGuestFormTemplate: {
     *     fields: [...]
     *   }
     * }
     */
    config: {
      type: DataTypes.JSONB,
      allowNull: false,
      defaultValue: {
        steps: [
          {
            id: 'basic',
            title: 'Basic Information',
            fields: [
              {
                id: 'name',
                type: 'text',
                label: 'Your Name',
                placeholder: 'Enter your full name',
                required: true,
              },
              {
                id: 'email',
                type: 'email',
                label: 'Email Address',
                placeholder: 'Enter your email',
                required: true,
              },
              {
                id: 'attendance',
                type: 'radio',
                label: 'Will you attend?',
                options: [
                  { value: 'yes', label: 'Yes' },
                  { value: 'no', label: 'No' },
                ],
                required: true,
              },
            ],
          },
        ],
        subGuestFormTemplate: {
          fields: [
            {
              id: 'name',
              type: 'text',
              label: 'Guest Name',
              placeholder: 'Enter guest\'s name',
              required: true,
            },
          ],
        },
      },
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
    modelName: 'FormConfig',
    tableName: 'form_configs',
    timestamps: true,
    paranoid: true,
    indexes: [
      {
        fields: ['event_id'],
      },
      {
        fields: ['event_id', 'is_active'],
      },
      {
        fields: ['event_id', 'version'],
      },
    ],
  },
);

module.exports = FormConfig;