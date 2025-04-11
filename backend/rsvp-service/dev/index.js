const createOrganization = require('./scripts/createOrganization');
const createEvent = require('./scripts/createEvent');
const createGuest = require('./scripts/createGuest');
const createRsvp = require('./scripts/createRsvp');
const createScheduleItem = require('./scripts/createScheduleItem');
const createFormConfig = require('./scripts/createFormConfig');

async function runDevScript() {
  const scriptName = process.argv[2];

  switch (scriptName) {
    case 'organization':
      await createOrganization();
      break;
    case 'event':
      await createEvent();
      break;
    case 'guest':
      await createGuest();
      break;
    case 'rsvp':
      await createRsvp();
      break;
    case 'schedule-item':
      await createScheduleItem();
      break;
    case 'form-config':
        await createFormConfig();
        break;
    default:
      console.log('Please specify a valid script: organization, event, guest, rsvp, or schedule-item');
      process.exit(1);
  }
}

runDevScript();