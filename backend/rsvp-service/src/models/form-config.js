
/**
 * FormConfig model
 * Represents the configuration for event RSVP forms
 */
module.exports = (sequelize, DataTypes) => {
  const FormConfig = sequelize.define('FormConfig', {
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
     * steps: [
     *   {
     *     id: string,
     *     title: string,
     *     conditionalDisplay: { field: string, value: any },
     *     fields: [
     *       {
     *         id: string,
     *         type: string,
     *         label: string,
     *         placeholder: string,
     *         required: boolean,
     *         options: array,
     *         defaultValue: any,
     *         conditionalDisplay: { field: string, value: any },
     *         ...
     *       }
     *     ]
     *   }
     * ],
     * subGuestFormTemplate: {
     *   fields: [...]
     * }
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
  }, {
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
  });

  // Define associations
  FormConfig.associate = function(models) {
    // Belongs to an event
    FormConfig.belongsTo(models.Event, {
      foreignKey: 'eventId',
    });
  };

  // Instance methods
  FormConfig.prototype.getFieldById = function(fieldId) {
    if (!this.config || !this.config.steps) return null;
    
    for (const step of this.config.steps) {
      if (!step.fields) continue;
      
      const field = step.fields.find(f => f.id === fieldId);
      if (field) return field;
    }
    
    return null;
  };

  FormConfig.prototype.getStepById = function(stepId) {
    if (!this.config || !this.config.steps) return null;
    return this.config.steps.find(step => step.id === stepId);
  };

  FormConfig.prototype.getRequiredFields = function() {
    if (!this.config || !this.config.steps) return [];
    
    const requiredFields = [];
    
    for (const step of this.config.steps) {
      if (!step.fields) continue;
      
      step.fields.forEach(field => {
        if (field.required) {
          requiredFields.push(field);
        }
      });
    }
    
    return requiredFields;
  };

  // Class methods
  FormConfig.findActiveConfig = function(eventId) {
    return this.findOne({
      where: {
        eventId: eventId,
        isActive: true
      },
      order: [['version', 'DESC']]
    });
  };

  FormConfig.createNewVersion = function(eventId, baseConfig) {
    return this.findOne({
      where: { eventId: eventId },
      order: [['version', 'DESC']]
    }).then(latestConfig => {
      const newVersion = latestConfig ? latestConfig.version + 1 : 1;
      
      // Deactivate all previous configs
      return this.update(
        { isActive: false },
        { where: { eventId: eventId } }
      ).then(() => {
        // Create new config version
        return this.create({
          eventId: eventId,
          version: newVersion,
          isActive: true,
          config: baseConfig || (latestConfig ? latestConfig.config : undefined)
        });
      });
    });
  };

  return FormConfig;
};