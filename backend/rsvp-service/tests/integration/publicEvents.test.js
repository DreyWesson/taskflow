const request = require('supertest');
const app = require('../../src/app');
const { sequelize, Organization, Event, Guest } = require('../../src/models');

describe('Public Events API', () => {
  let organization;
  let publicEvent;
  let privateEvent;
  let passwordEvent;
  let guest;
  let invitationCode;
  
  beforeAll(async () => {
    // Initialize database and apply migrations if needed
    await sequelize.sync({ force: true });
    
    // Create a test organization
    organization = await Organization.create({
      name: 'Public Test Org',
      slug: 'public-test-org',
      email: 'public.test@example.com',
      isActive: true
    });
    
    // Create public event
    publicEvent = await Event.create({
      organizationId: organization.id,
      title: 'Public Event',
      slug: 'public-event',
      eventType: 'conference',
      startDate: new Date(),
      status: 'published',
      visibility: 'public'
    });
    
    // Create private event
    privateEvent = await Event.create({
      organizationId: organization.id,
      title: 'Private Event',
      slug: 'private-event',
      eventType: 'wedding',
      startDate: new Date(),
      status: 'published',
      visibility: 'private'
    });
    
// Create password-protected event
passwordEvent = await Event.create({
    organizationId: organization.id,
    title: 'Password Protected Event',
    slug: 'password-event',
    eventType: 'wedding',
    startDate: new Date(),
    status: 'published',
    visibility: 'password-protected',
    settings: {
      passwordProtection: {
        enabled: true,
        password: 'testpassword123'
      }
    }
  });
  
  // Create guest for RSVP testing
  guest = await Guest.create({
    eventId: publicEvent.id,
    firstName: 'Public',
    lastName: 'Guest',
    fullName: 'Public Guest',
    email: 'public.guest@example.com',
    invitationCode: 'PUBLGST',
    allowedPlusOnes: 2
  });
  
  invitationCode = guest.invitationCode;
});

afterAll(async () => {
  // Close database connection
  await sequelize.close();
});

describe('GET /api/v1/public/events/:eventSlug', () => {
  it('should retrieve public event details', async () => {
    const response = await request(app)
      .get(`/api/v1/public/events/${publicEvent.slug}`)
      .expect(200);

    expect(response.body.status).toBe('success');
    expect(response.body.data).toHaveProperty('id', publicEvent.id);
    expect(response.body.data).toHaveProperty('title', publicEvent.title);
    expect(response.body.data.organization).toHaveProperty('name', organization.name);
    expect(response.body.data.organization).toHaveProperty('slug', organization.slug);
  });

  it('should deny access to private event', async () => {
    const response = await request(app)
      .get(`/api/v1/public/events/${privateEvent.slug}`)
      .expect(403);

    expect(response.body.status).toBe('error');
    expect(response.body.message).toContain('private');
  });

  it('should require password for password-protected event', async () => {
    const response = await request(app)
      .get(`/api/v1/public/events/${passwordEvent.slug}`)
      .expect(403);

    expect(response.body.status).toBe('error');
    expect(response.body.message).toContain('password');
  });

  it('should allow access to password-protected event with correct password', async () => {
    const response = await request(app)
      .get(`/api/v1/public/events/${passwordEvent.slug}?password=testpassword123`)
      .expect(200);

    expect(response.body.status).toBe('success');
    expect(response.body.data).toHaveProperty('id', passwordEvent.id);
  });

  it('should deny access with incorrect password', async () => {
    const response = await request(app)
      .get(`/api/v1/public/events/${passwordEvent.slug}?password=wrongpassword`)
      .expect(403);

    expect(response.body.status).toBe('error');
    expect(response.body.message).toContain('password');
  });
});

describe('GET /api/v1/public/events/:eventSlug/guests/:invitationCode', () => {
  it('should verify valid invitation code', async () => {
    const response = await request(app)
      .get(`/api/v1/public/events/${publicEvent.slug}/guests/${invitationCode}`)
      .expect(200);

    expect(response.body.status).toBe('success');
    expect(response.body.data).toHaveProperty('guest');
    expect(response.body.data.guest).toHaveProperty('fullName', guest.fullName);
    expect(response.body.data.guest).toHaveProperty('invitationCode', invitationCode);
  });

  it('should return error for invalid invitation code', async () => {
    const response = await request(app)
      .get(`/api/v1/public/events/${publicEvent.slug}/guests/INVALID`)
      .expect(404);

    expect(response.body.status).toBe('error');
    expect(response.body.message).toContain('Invalid invitation code');
  });
});

describe('POST /api/v1/public/events/:eventSlug/rsvp', () => {
  it('should submit RSVP with valid invitation code', async () => {
    const rsvpData = {
      invitationCode: invitationCode,
      status: 'attending',
      plusOneCount: 1,
      mealPreferences: {
        main: 'Chicken',
        dessert: 'Ice Cream'
      },
      comments: 'Looking forward to it!'
    };

    const response = await request(app)
      .post(`/api/v1/public/events/${publicEvent.slug}/rsvp`)
      .send(rsvpData)
      .expect(200);

    expect(response.body.status).toBe('success');
    expect(response.body.data).toHaveProperty('rsvp');
    expect(response.body.data.rsvp.status).toBe(rsvpData.status);
    expect(response.body.data.rsvp.plusOneCount).toBe(rsvpData.plusOneCount);
    expect(response.body.data.rsvp.comments).toBe(rsvpData.comments);
  });

  it('should return error for invalid invitation code', async () => {
    const rsvpData = {
      invitationCode: 'INVALID',
      status: 'attending'
    };

    const response = await request(app)
      .post(`/api/v1/public/events/${publicEvent.slug}/rsvp`)
      .send(rsvpData)
      .expect(404);

    expect(response.body.status).toBe('error');
    expect(response.body.message).toContain('Invalid invitation code');
  });

  it('should validate required fields', async () => {
    const invalidData = {
      invitationCode: invitationCode
      // Missing required status field
    };

    const response = await request(app)
      .post(`/api/v1/public/events/${publicEvent.slug}/rsvp`)
      .send(invalidData)
      .expect(422);

    expect(response.body.status).toBe('error');
    expect(response.body).toHaveProperty('errors');
  });
});
});