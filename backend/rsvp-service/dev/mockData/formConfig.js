const { v4: uuidv4 } = require('uuid');

const createMockFormConfig = (eventId) => ({
  id: uuidv4(),
  eventId: eventId,
  version: 1,
  isActive: true,
  config: {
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
            required: true
          },
          {
            id: 'email',
            type: 'email',
            label: 'Email Address',
            placeholder: 'Enter your email',
            required: true
          },
          {
            id: 'attendance',
            type: 'radio',
            label: 'Will you attend?',
            options: [
              { value: 'yes', label: 'Yes' },
              { value: 'no', label: 'No' }
            ],
            required: true
          }
        ]
      }
    ],
    subGuestFormTemplate: {
      fields: [
        {
          id: 'name',
          type: 'text',
          label: 'Guest Name',
          placeholder: 'Enter guest\'s name',
          required: true
        }
      ]
    }
  }
});

module.exports = createMockFormConfig;