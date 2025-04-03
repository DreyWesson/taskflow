// tests/unit/controllers/qrController.test.js
const { 
    generateQRCode, 
    validateQRCode, 
    generateBatchQRCodes,
    getQRCodeById,
    processCheckIn,
    getEventQRStats
  } = require('../../../controllers/qrController');
  const { ApiError } = require('../../../utils/apiError');
  const crypto = require('crypto');
  const QRCode = require('qrcode');
  const { v4: uuidv4 } = require('uuid');
  
  // Mock dependencies
  jest.mock('qrcode');
  jest.mock('uuid');
  jest.mock('crypto');
  
  describe('QR Code Controller', () => {
    let req;
    let res;
    let next;
    let redisClient;
  
    beforeEach(() => {
      // Mock Redis client
      redisClient = {
        set: jest.fn().mockResolvedValue('OK'),
        get: jest.fn(),
        del: jest.fn().mockResolvedValue(1),
        sAdd: jest.fn().mockResolvedValue(1),
        sMembers: jest.fn(),
        mGet: jest.fn(),
        scan: jest.fn()
      };
  
      // Mock request object
      req = {
        body: {},
        params: {},
        redisClient,
        logger: {
          info: jest.fn(),
          error: jest.fn()
        },
        user: {
          id: 'user-123',
          roles: ['event-staff']
        },
        headers: {
          authorization: 'Bearer test-token'
        }
      };
  
      // Mock response object
      res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn()
      };
  
      // Mock next function
      next = jest.fn();
  
      // Mock UUID generation
      uuidv4.mockReturnValue('test-uuid');
  
      // Mock QR code generation
      QRCode.toDataURL.mockResolvedValue('data:image/png;base64,qrcode-data');
  
      // Mock crypto
      const mockHmac = {
        update: jest.fn().mockReturnThis(),
        digest: jest.fn().mockReturnValue('test-signature')
      };
      crypto.createHmac.mockReturnValue(mockHmac);
    });
  
    afterEach(() => {
      jest.clearAllMocks();
    });
  
    describe('generateQRCode', () => {
      it('should generate an event QR code', async () => {
        // Arrange
        req.body = {
          eventId: 'event-123',
          qrType: 'event',
          coupleName: 'johnmary',
          baseUrl: 'https://oporify.com'
        };
  
        // Act
        await generateQRCode(req, res, next);
  
        // Assert
        expect(QRCode.toDataURL).toHaveBeenCalled();
        expect(redisClient.set).toHaveBeenCalled();
        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith(expect.objectContaining({
          qrId: 'test-uuid',
          eventId: 'event-123',
          qrType: 'event'
        }));
      });
  
      it('should generate an RSVP QR code with guest ID', async () => {
        // Arrange
        req.body = {
          eventId: 'event-123',
          guestId: 'guest-456',
          qrType: 'rsvp',
          coupleName: 'johnmary',
          baseUrl: 'https://oporify.com'
        };
  
        // Act
        await generateQRCode(req, res, next);
  
        // Assert
        expect(QRCode.toDataURL).toHaveBeenCalled();
        expect(redisClient.set).toHaveBeenCalled();
        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith(expect.objectContaining({
          qrId: 'test-uuid',
          eventId: 'event-123',
          guestId: 'guest-456',
          qrType: 'rsvp'
        }));
      });
  
      it('should return 400 when required parameters are missing', async () => {
        // Arrange
        req.body = {
          // Missing eventId
          qrType: 'event'
        };
  
        // Act
        await generateQRCode(req, res, next);
  
        // Assert
        expect(next).toHaveBeenCalledWith(expect.any(ApiError));
        expect(next.mock.calls[0][0].statusCode).toBe(400);
      });
  
      it('should return 400 for invalid QR type', async () => {
        // Arrange
        req.body = {
          eventId: 'event-123',
          qrType: 'invalid-type'
        };
  
        // Act
        await generateQRCode(req, res, next);
  
        // Assert
        expect(next).toHaveBeenCalledWith(expect.any(ApiError));
        expect(next.mock.calls[0][0].statusCode).toBe(400);
      });
    });
  
    describe('validateQRCode', () => {
      it('should validate a valid QR code', async () => {
        // Arrange
        req.body = {
          qrPayload: JSON.stringify({
            data: { qrId: 'test-uuid', timestamp: Date.now() },
            signature: 'test-signature'
          })
        };
  
        redisClient.get.mockResolvedValue(JSON.stringify({
          qrId: 'test-uuid',
          eventId: 'event-123',
          qrType: 'event'
        }));
  
        // Act
        await validateQRCode(req, res, next);
  
        // Assert
        expect(redisClient.get).toHaveBeenCalledWith('qr:test-uuid');
        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith(expect.objectContaining({
          valid: true,
          data: expect.objectContaining({
            qrId: 'test-uuid',
            eventId: 'event-123'
          })
        }));
      });
  
      it('should handle invalid QR code payload', async () => {
        // Arrange
        req.body = {
          qrPayload: 'not-json-data'
        };
  
        // Act
        await validateQRCode(req, res, next);
  
        // Assert
        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith(expect.objectContaining({
          valid: false
        }));
      });
  
      it('should handle expired QR code', async () => {
        // Arrange
        req.body = {
          qrPayload: JSON.stringify({
            data: { qrId: 'test-uuid', timestamp: Date.now() },
            signature: 'test-signature'
          })
        };
  
        // Simulate expired/non-existent QR code
        redisClient.get.mockResolvedValue(null);
  
        // Act
        await validateQRCode(req, res, next);
  
        // Assert
        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith(expect.objectContaining({
          valid: false,
          reason: 'QR code not found or expired'
        }));
      });
  
      it('should handle invalid signature', async () => {
        // Arrange
        req.body = {
          qrPayload: JSON.stringify({
            data: { qrId: 'test-uuid', timestamp: Date.now() },
            signature: 'invalid-signature'
          })
        };
  
        // Mock signature validation to fail
        const mockHmac = {
          update: jest.fn().mockReturnThis(),
          digest: jest.fn().mockReturnValue('different-signature')
        };
        crypto.createHmac.mockReturnValue(mockHmac);
  
        // Act
        await validateQRCode(req, res, next);
  
        // Assert
        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith(expect.objectContaining({
          valid: false,
          reason: 'Invalid signature'
        }));
      });
    });
  
    describe('generateBatchQRCodes', () => {
      it('should generate QR codes for multiple guests', async () => {
        // Arrange
        req.body = {
          eventId: 'event-123',
          qrType: 'rsvp',
          coupleName: 'johnmary',
          baseUrl: 'https://oporify.com',
          guests: [
            { guestId: 'guest-1', displayName: 'John Doe' },
            { guestId: 'guest-2', displayName: 'Jane Smith' }
          ]
        };
  
        // Act
        await generateBatchQRCodes(req, res, next);
  
        // Assert
        expect(QRCode.toDataURL).toHaveBeenCalledTimes(2);
        expect(redisClient.set).toHaveBeenCalledTimes(2);
        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith(expect.objectContaining({
          success: true,
          total: 2,
          successful: 2
        }));
      });
  
      it('should handle errors for individual guests', async () => {
        // Arrange
        req.body = {
          eventId: 'event-123',
          qrType: 'rsvp',
          guests: [
            { guestId: 'guest-1', displayName: 'John Doe' },
            { guestId: '', displayName: 'Invalid Guest' } // Missing guestId
          ]
        };
  
        // Act
        await generateBatchQRCodes(req, res, next);
  
        // Assert
        expect(QRCode.toDataURL).toHaveBeenCalledTimes(1); // Only for the valid guest
        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith(expect.objectContaining({
          success: true,
          total: 2,
          successful: 1,
          failed: 1
        }));
      });
  
      it('should return 400 when required parameters are missing', async () => {
        // Arrange
        req.body = {
          // Missing eventId
          qrType: 'rsvp',
          guests: []
        };
  
        // Act
        await generateBatchQRCodes(req, res, next);
  
        // Assert
        expect(next).toHaveBeenCalledWith(expect.any(ApiError));
        expect(next.mock.calls[0][0].statusCode).toBe(400);
      });
    });
  
    describe('getQRCodeById', () => {
      it('should retrieve a QR code by ID', async () => {
        // Arrange
        req.params = { qrId: 'test-uuid' };
        
        redisClient.get.mockResolvedValue(JSON.stringify({
          qrId: 'test-uuid',
          eventId: 'event-123',
          qrType: 'event',
          payload: 'https://oporify.com/johnmary/rsvp'
        }));
  
        // Act
        await getQRCodeById(req, res, next);
  
        // Assert
        expect(redisClient.get).toHaveBeenCalledWith('qr:test-uuid');
        expect(QRCode.toDataURL).toHaveBeenCalled();
        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith(expect.objectContaining({
          qrId: 'test-uuid',
          eventId: 'event-123'
        }));
      });
  
      it('should return 404 for non-existent QR code', async () => {
        // Arrange
        req.params = { qrId: 'non-existent-uuid' };
        
        redisClient.get.mockResolvedValue(null);
  
        // Act
        await getQRCodeById(req, res, next);
  
        // Assert
        expect(next).toHaveBeenCalledWith(expect.any(ApiError));
        expect(next.mock.calls[0][0].statusCode).toBe(404);
      });
    });
  
    describe('processCheckIn', () => {
      it('should process valid check-in', async () => {
        // Arrange
        req.body = {
          qrPayload: JSON.stringify({
            data: { qrId: 'test-uuid', timestamp: Date.now() },
            signature: 'test-signature'
          }),
          eventId: 'event-123',
          checkInNotes: 'VIP entrance'
        };
        
        redisClient.get.mockResolvedValue(JSON.stringify({
          qrId: 'test-uuid',
          eventId: 'event-123',
          guestId: 'guest-456',
          guestName: 'John Doe',
          qrType: 'check-in'
        }));
  
        // Act
        await processCheckIn(req, res, next);
  
        // Assert
        expect(redisClient.set).toHaveBeenCalled(); // Store check-in record
        expect(redisClient.sAdd).toHaveBeenCalled(); // Add to check-ins list
        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith(expect.objectContaining({
          success: true,
          guestId: 'guest-456',
          eventId: 'event-123'
        }));
      });
  
      it('should handle QR code for different event', async () => {
        // Arrange
        req.body = {
          qrPayload: JSON.stringify({
            data: { qrId: 'test-uuid', timestamp: Date.now() },
            signature: 'test-signature'
          }),
          eventId: 'wrong-event-id',
          checkInNotes: 'VIP entrance'
        };
        
        redisClient.get.mockResolvedValue(JSON.stringify({
          qrId: 'test-uuid',
          eventId: 'event-123', // Different from request
          guestId: 'guest-456',
          qrType: 'check-in'
        }));
  
        // Act
        await processCheckIn(req, res, next);
  
        // Assert
        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith(expect.objectContaining({
          success: false,
          reason: 'QR code is for a different event'
        }));
      });
  
      it('should return 400 when required parameters are missing', async () => {
        // Arrange
        req.body = {
          // Missing qrPayload
          eventId: 'event-123'
        };
  
        // Act
        await processCheckIn(req, res, next);
  
        // Assert
        expect(next).toHaveBeenCalledWith(expect.any(ApiError));
        expect(next.mock.calls[0][0].statusCode).toBe(400);
      });
    });
  
    describe('getEventQRStats', () => {
      it('should retrieve QR code statistics for an event', async () => {
        // Arrange
        req.params = { eventId: 'event-123' };
        
        // Mock Redis scan response for QR codes
        redisClient.scan
          .mockResolvedValueOnce({ cursor: '0', keys: ['qr:1', 'qr:2', 'qr:3'] });
        
        // Mock Redis mGet for QR code data
        redisClient.mGet.mockResolvedValueOnce([
          JSON.stringify({ eventId: 'event-123', qrType: 'event', expiresAt: new Date(Date.now() + 86400000).toISOString() }),
          JSON.stringify({ eventId: 'event-123', qrType: 'rsvp', expiresAt: new Date(Date.now() + 86400000).toISOString() }),
          JSON.stringify({ eventId: 'different-event', qrType: 'rsvp', expiresAt: new Date(Date.now() + 86400000).toISOString() })
        ]);
        
        // Mock check-in data
        redisClient.sMembers.mockResolvedValue(['checkin-1', 'checkin-2']);
        redisClient.mGet.mockResolvedValueOnce([
          JSON.stringify({
            guestId: 'guest-1',
            timestamp: new Date().toISOString()
          }),
          JSON.stringify({
            guestId: 'guest-2',
            timestamp: new Date().toISOString()
          })
        ]);
  
        // Act
        await getEventQRStats(req, res, next);
  
        // Assert
        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith(expect.objectContaining({
          totalQRCodes: expect.any(Number),
          activeQRCodes: expect.any(Number),
          qrCodesByType: expect.any(Object),
          checkInStats: expect.any(Object)
        }));
      });
  
      it('should return 400 when event ID is missing', async () => {
        // Arrange
        req.params = {}; // Missing eventId
  
        // Act
        await getEventQRStats(req, res, next);
  
        // Assert
        expect(next).toHaveBeenCalledWith(expect.any(ApiError));
        expect(next.mock.calls[0][0].statusCode).toBe(400);
      });
    });
  });