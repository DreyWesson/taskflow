const request = require('supertest');
const app = require('../../src/app');
const { sequelize, Organization, Event, RegistryItem } = require('../../src/models');

describe('RegistryItems API', () => {
  // Mock token for authentication
  const mockToken = 'mock-token';
  let organization;
  let organizationSlug;
  let event;
  let eventId;
  
  beforeAll(async () => {
    // Initialize database and apply migrations if needed
    await sequelize.sync({ force: true });
    
    // Create a test organization
    organization = await Organization.create({
      name: 'Registry Test Org',
      slug: 'registry-test-org',
      email: 'registry.test@example.com',
      isActive: true
    });
    
    organizationSlug = organization.slug;
    
    // Create a test event
    event = await Event.create({
      organizationId: organization.id,
      title: 'Registry Test Event',
      slug: 'registry-test-event',
      eventType: 'wedding',
      startDate: new Date(),
      status: 'published'
    });
    
    eventId = event.id;
  });

  afterAll(async () => {
    // Close database connection
    await sequelize.close();
  });

  describe('POST /api/v1/organizations/:organizationSlug/events/:eventId/registry-items', () => {
    it('should create a gift registry item', async () => {
      const itemData = {
        type: 'gift',
        name: 'Espresso Machine',
        description: 'A high-quality espresso machine for our new home',
        category: 'Kitchen',
        price: 399.99,
        currency: 'USD',
        quantity: 1,
        priority: 'high',
        externalUrl: 'https://store.example.com/products/espresso-machine',
        registrySource: 'Amazon'
      };

      const response = await request(app)
        .post(`/api/v1/organizations/${organizationSlug}/events/${eventId}/registry-items`)
        .set('Authorization', `Bearer ${mockToken}`)
        .send(itemData)
        .expect(201);

      expect(response.body.status).toBe('success');
      expect(response.body.data).toHaveProperty('id');
      expect(response.body.data.name).toBe(itemData.name);
      expect(response.body.data.type).toBe('gift');
      expect(response.body.data.price).toBe('399.99');
      expect(response.body.data.status).toBe('available');
      expect(response.body.data.eventId).toBe(eventId);
    });

    it('should create a monetary registry item', async () => {
      const itemData = {
        type: 'monetary',
        name: 'Honeymoon Fund',
        description: 'Help us fund our dream honeymoon',
        targetAmount: 2000,
        currency: 'USD',
        paymentInfo: {
          paypal: 'couple@example.com',
          venmo: '@couple-example'
        }
      };

      const response = await request(app)
        .post(`/api/v1/organizations/${organizationSlug}/events/${eventId}/registry-items`)
        .set('Authorization', `Bearer ${mockToken}`)
        .send(itemData)
        .expect(201);

      expect(response.body.status).toBe('success');
      expect(response.body.data).toHaveProperty('id');
      expect(response.body.data.name).toBe(itemData.name);
      expect(response.body.data.type).toBe('monetary');
      expect(response.body.data.targetAmount).toBe('2000.00');
      expect(response.body.data.currentAmount).toBe('0.00');
      expect(response.body.data.paymentInfo).toEqual(itemData.paymentInfo);
    });

    it('should validate required fields', async () => {
      const invalidData = {
        // Missing required name field
        type: 'gift',
        price: 99.99
      };

      const response = await request(app)
        .post(`/api/v1/organizations/${organizationSlug}/events/${eventId}/registry-items`)
        .set('Authorization', `Bearer ${mockToken}`)
        .send(invalidData)
        .expect(422);

      expect(response.body.status).toBe('error');
      expect(response.body).toHaveProperty('errors');
    });
  });

  describe('GET /api/v1/organizations/:organizationSlug/events/:eventId/registry-items', () => {
    beforeAll(async () => {
      // Create additional registry items for testing
      await RegistryItem.bulkCreate([
        {
          eventId: eventId,
          type: 'gift',
          name: 'Dining Set',
          description: 'A complete dining set for 12',
          category: 'Dining',
          price: 599.99,
          quantity: 1,
          status: 'available',
          isVisible: true
        },
        {
          eventId: eventId,
          type: 'gift',
          name: 'Blender',
          description: 'High-powered blender',
          category: 'Kitchen',
          price: 149.99,
          quantity: 1,
          status: 'available',
          isVisible: true
        },
        {
          eventId: eventId,
          type: 'experience',
          name: 'Cooking Class',
          description: 'Couples cooking class',
          price: 200,
          status: 'available',
          isVisible: true
        }
      ]);
    });

    it('should list all registry items', async () => {
      const response = await request(app)
        .get(`/api/v1/organizations/${organizationSlug}/events/${eventId}/registry-items`)
        .set('Authorization', `Bearer ${mockToken}`)
        .expect(200);

      expect(response.body.status).toBe('success');
      expect(response.body.data).toBeInstanceOf(Array);
      expect(response.body.data.length).toBeGreaterThanOrEqual(5); // 2 created earlier + 3 from the bulk create
    });

    it('should filter registry items by type', async () => {
      const response = await request(app)
        .get(`/api/v1/organizations/${organizationSlug}/events/${eventId}/registry-items?type=gift`)
        .set('Authorization', `Bearer ${mockToken}`)
        .expect(200);

      expect(response.body.status).toBe('success');
      expect(response.body.data.every(item => item.type === 'gift')).toBe(true);
    });

    it('should filter registry items by category', async () => {
      const response = await request(app)
        .get(`/api/v1/organizations/${organizationSlug}/events/${eventId}/registry-items?category=Kitchen`)
        .set('Authorization', `Bearer ${mockToken}`)
        .expect(200);

      expect(response.body.status).toBe('success');
      expect(response.body.data.every(item => item.category === 'Kitchen')).toBe(true);
    });
  });

  describe('GET /api/v1/organizations/:organizationSlug/events/:eventId/registry-items/:itemId', () => {
    let itemId;

    beforeAll(async () => {
      // Create a registry item to test with
      const item = await RegistryItem.create({
        eventId: eventId,
        type: 'gift',
        name: 'Coffee Maker',
        description: 'Pour-over coffee maker',
        category: 'Kitchen',
        price: 49.99,
        quantity: 1,
        status: 'available'
      });
      
      itemId = item.id;
    });

    it('should get registry item by ID', async () => {
      const response = await request(app)
        .get(`/api/v1/organizations/${organizationSlug}/events/${eventId}/registry-items/${itemId}`)
        .set('Authorization', `Bearer ${mockToken}`)
        .expect(200);

      expect(response.body.status).toBe('success');
      expect(response.body.data).toHaveProperty('id', itemId);
      expect(response.body.data.name).toBe('Coffee Maker');
    });

    it('should return 404 for non-existent registry item', async () => {
      const nonExistentId = '00000000-0000-0000-0000-000000000000';
      
      const response = await request(app)
        .get(`/api/v1/organizations/${organizationSlug}/events/${eventId}/registry-items/${nonExistentId}`)
        .set('Authorization', `Bearer ${mockToken}`)
        .expect(404);

      expect(response.body.status).toBe('error');
      expect(response.body.message).toContain('not found');
    });
  });

  describe('PUT /api/v1/organizations/:organizationSlug/events/:eventId/registry-items/:itemId', () => {
    let itemId;

    beforeAll(async () => {
      // Create a registry item to test updating
      const item = await RegistryItem.create({
        eventId: eventId,
        type: 'gift',
        name: 'Update Me',
        price: 99.99,
        quantity: 1,
        status: 'available'
      });
      
      itemId = item.id;
    });

    it('should update a registry item', async () => {
      const updateData = {
        name: 'Updated Item Name',
        description: 'New description',
        price: 129.99,
        isVisible: false
      };

      const response = await request(app)
        .put(`/api/v1/organizations/${organizationSlug}/events/${eventId}/registry-items/${itemId}`)
        .set('Authorization', `Bearer ${mockToken}`)
        .send(updateData)
        .expect(200);

      expect(response.body.status).toBe('success');
      expect(response.body.data).toHaveProperty('id', itemId);
      expect(response.body.data.name).toBe(updateData.name);
      expect(response.body.data.price).toBe('129.99');
      expect(response.body.data.isVisible).toBe(false);
    });
  });

  describe('DELETE /api/v1/organizations/:organizationSlug/events/:eventId/registry-items/:itemId', () => {
    let itemId;

    beforeAll(async () => {
      // Create a registry item to test deletion
      const item = await RegistryItem.create({
        eventId: eventId,
        type: 'gift',
        name: 'Delete Me',
        price: 59.99,
        quantity: 1
      });
      
      itemId = item.id;
    });

    it('should delete a registry item', async () => {
      const response = await request(app)
        .delete(`/api/v1/organizations/${organizationSlug}/events/${eventId}/registry-items/${itemId}`)
        .set('Authorization', `Bearer ${mockToken}`)
        .expect(200);

      expect(response.body.status).toBe('success');
      expect(response.body.data).toBeNull();

      // Verify the item is no longer available
      const checkResponse = await request(app)
        .get(`/api/v1/organizations/${organizationSlug}/events/${eventId}/registry-items/${itemId}`)
        .set('Authorization', `Bearer ${mockToken}`)
        .expect(404);
    });
  });

  describe('POST /api/v1/organizations/:organizationSlug/events/:eventId/registry-items/:itemId/contributions', () => {
    let itemId;

    beforeAll(async () => {
      // Create a monetary registry item to test contributions
      const item = await RegistryItem.create({
        eventId: eventId,
        type: 'monetary',
        name: 'Honeymoon Fund',
        targetAmount: 1000.00,
        currentAmount: 0.00,
        status: 'available'
      });
      
      itemId = item.id;
    });

    it('should add a contribution to a monetary item', async () => {
      const contributionData = {
        amount: 100.00,
        contributorName: 'John Smith',
        contributorEmail: 'john.smith@example.com',
        message: 'Enjoy your honeymoon!'
      };

      const response = await request(app)
        .post(`/api/v1/organizations/${organizationSlug}/events/${eventId}/registry-items/${itemId}/contributions`)
        .set('Authorization', `Bearer ${mockToken}`)
        .send(contributionData)
        .expect(200);

      expect(response.body.status).toBe('success');
      expect(response.body.data).toHaveProperty('id', itemId);
      expect(response.body.data.currentAmount).toBe('100.00');
      expect(response.body.data.status).toBe('partially_fulfilled');
      expect(response.body.data.contributions).toBeInstanceOf(Array);
      expect(response.body.data.contributions.length).toBe(1);
      expect(response.body.data.contributions[0].amount).toBe(100.00);
      expect(response.body.data.contributions[0].contributorName).toBe('John Smith');
    });

    it('should mark item as fulfilled when target is reached', async () => {
      const contributionData = {
        amount: 900.00,
        contributorName: 'Jane Doe',
        contributorEmail: 'jane.doe@example.com'
      };

      const response = await request(app)
        .post(`/api/v1/organizations/${organizationSlug}/events/${eventId}/registry-items/${itemId}/contributions`)
        .set('Authorization', `Bearer ${mockToken}`)
        .send(contributionData)
        .expect(200);

      expect(response.body.status).toBe('success');
      expect(response.body.data.currentAmount).toBe('1000.00');
      expect(response.body.data.status).toBe('fulfilled');
      expect(response.body.data.contributions.length).toBe(2);
    });
  });
});