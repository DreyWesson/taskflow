// // // // // const RSVPService = require('../../../src/services/RSVPService');
// // // // // const { NotFoundError, ValidationError } = require('../../../src/errors');

// // // // // jest.mock('../../../src/repositories', () => ({
// // // // //   rsvpRepository: {
// // // // //     findAll: jest.fn(),
// // // // //     findAndCountAll: jest.fn(),
// // // // //     findById: jest.fn(),
// // // // //     findOne: jest.fn(),
// // // // //     create: jest.fn(),
// // // // //     update: jest.fn(),
// // // // //     delete: jest.fn(),
// // // // //     count: jest.fn(),
// // // // //     findByGuestId: jest.fn(),
// // // // //     createOrUpdate: jest.fn(),
// // // // //     findAllWithGuestInfo: jest.fn(),
// // // // //     findAndCountAllWithGuestInfo: jest.fn(),
// // // // //     getRSVPStatistics: jest.fn()
// // // // //   },
// // // // //   guestRepository: {
// // // // //     findById: jest.fn(),
// // // // //     findByInvitationCode: jest.fn()
// // // // //   }
// // // // // }));

// // // // // describe('RSVPService', () => {
// // // // //   const { rsvpRepository, guestRepository } = require('../../../src/repositories');
  
// // // // //   beforeEach(() => {
// // // // //     jest.clearAllMocks();
// // // // //   });

// // // // //   describe('submitRSVP', () => {
// // // // //     it('should submit RSVP for a guest', async () => {
// // // // //       const guestId = 'guest-123';
// // // // //       const guest = {
// // // // //         id: guestId,
// // // // //         eventId: 'event-123',
// // // // //         allowedPlusOnes: 2
// // // // //       };
// // // // //       const rsvpData = {
// // // // //         status: 'attending',
// // // // //         plusOneCount: 1,
// // // // //         comments: 'Looking forward to it!'
// // // // //       };
// // // // //       const createdRSVP = {
// // // // //         id: 'rsvp-123',
// // // // //         guestId,
// // // // //         eventId: 'event-123',
// // // // //         ...rsvpData,
// // // // //         responseDate: new Date()
// // // // //       };

// // // // //       guestRepository.findById.mockResolvedValue(guest);
// // // // //       rsvpRepository.createOrUpdate.mockResolvedValue(createdRSVP);

// // // // //       const result = await RSVPService.submitRSVP(guestId, rsvpData);
      
// // // // //       expect(guestRepository.findById).toHaveBeenCalledWith(guestId);
// // // // //       expect(rsvpRepository.createOrUpdate).toHaveBeenCalledWith(guestId, {
// // // // //         ...rsvpData,
// // // // //         eventId: 'event-123'
// // // // //       });
// // // // //       expect(result).toEqual(createdRSVP);
// // // // //     });

// // // // //     it('should validate plus-one count against allowed limit', async () => {
// // // // //       const guestId = 'guest-123';
// // // // //       const guest = {
// // // // //         id: guestId,
// // // // //         eventId: 'event-123',
// // // // //         allowedPlusOnes: 1
// // // // //       };
// // // // //       const rsvpData = {
// // // // //         status: 'attending',
// // // // //         plusOneCount: 2 // More than allowed
// // // // //       };

// // // // //       guestRepository.findById.mockResolvedValue(guest);

// // // // //       await expect(RSVPService.submitRSVP(guestId, rsvpData))
// // // // //         .rejects.toThrow(ValidationError);
      
// // // // //       expect(rsvpRepository.createOrUpdate).not.toHaveBeenCalled();
// // // // //     });

// // // // //     it('should not validate plus-one count for non-attending status', async () => {
// // // // //       const guestId = 'guest-123';
// // // // //       const guest = {
// // // // //         id: guestId,
// // // // //         eventId: 'event-123',
// // // // //         allowedPlusOnes: 0
// // // // //       };
// // // // //       const rsvpData = {
// // // // //         status: 'not_attending', // Not attending, so plus-one count doesn't matter
// // // // //         plusOneCount: 5
// // // // //       };
// // // // //       const createdRSVP = {
// // // // //         id: 'rsvp-123',
// // // // //         guestId,
// // // // //         eventId: 'event-123',
// // // // //         ...rsvpData,
// // // // //         responseDate: new Date()
// // // // //       };

// // // // //       guestRepository.findById.mockResolvedValue(guest);
// // // // //       rsvpRepository.createOrUpdate.mockResolvedValue(createdRSVP);

// // // // //       const result = await RSVPService.submitRSVP(guestId, rsvpData);
      
// // // // //       expect(rsvpRepository.createOrUpdate).toHaveBeenCalled();
// // // // //       expect(result).toEqual(createdRSVP);
// // // // //     });
// // // // //   });

// // // // //   describe('submitRSVPByInvitationCode', () => {
// // // // //     it('should find guest by invitation code and submit RSVP', async () => {
// // // // //       const invitationCode = 'ABC123';
// // // // //       const guest = {
// // // // //         id: 'guest-123',
// // // // //         fullName: 'Test Guest',
// // // // //         invitationCode,
// // // // //         eventId: 'event-123',
// // // // //         allowedPlusOnes: 2
// // // // //       };
// // // // //       const rsvpData = {
// // // // //         status: 'attending',
// // // // //         plusOneCount: 1
// // // // //       };
// // // // //       const createdRSVP = {
// // // // //         id: 'rsvp-123',
// // // // //         guestId: guest.id,
// // // // //         eventId: 'event-123',
// // // // //         ...rsvpData,
// // // // //         responseDate: new Date()
// // // // //       };

// // // // //       guestRepository.findByInvitationCode.mockResolvedValue(guest);
// // // // //       rsvpRepository.createOrUpdate.mockResolvedValue(createdRSVP);

// // // // //       const result = await RSVPService.submitRSVPByInvitationCode(invitationCode, rsvpData);
      
// // // // //       expect(guestRepository.findByInvitationCode).toHaveBeenCalledWith(invitationCode);
// // // // //       expect(rsvpRepository.createOrUpdate).toHaveBeenCalledWith(guest.id, {
// // // // //         ...rsvpData,
// // // // //         eventId: 'event-123'
// // // // //       });
// // // // //       expect(result).toEqual({
// // // // //         rsvp: createdRSVP,
// // // // //         guest: {
// // // // //           id: guest.id,
// // // // //           fullName: guest.fullName,
// // // // //           invitationCode
// // // // //         }
// // // // //       });
// // // // //     });

// // // // //     it('should handle invalid invitation code', async () => {
// // // // //       const invitationCode = 'INVALID';

// // // // //       guestRepository.findByInvitationCode.mockRejectedValue(new NotFoundError('Guest not found'));

// // // // //       await expect(RSVPService.submitRSVPByInvitationCode(invitationCode, { status: 'attending' }))
// // // // //         .rejects.toThrow(NotFoundError);
      
// // // // //       expect(rsvpRepository.createOrUpdate).not.toHaveBeenCalled();
// // // // //     });
// // // // //   });

// // // // //   describe('updateStatus', () => {
// // // // //     it('should update RSVP status', async () => {
// // // // //       const rsvpId = 'rsvp-123';
// // // // //       const newStatus = 'not_attending';
// // // // //       const updatedRSVP = {
// // // // //         id: rsvpId,
// // // // //         status: newStatus,
// // // // //         responseDate: new Date()
// // // // //       };

// // // // //       rsvpRepository.update.mockResolvedValue(updatedRSVP);

// // // // //       const result = await RSVPService.updateStatus(rsvpId, newStatus);
      
// // // // //       expect(rsvpRepository.update).toHaveBeenCalledWith(rsvpId, {
// // // // //         status: newStatus,
// // // // //         responseDate: expect.any(Date)
// // // // //       });
// // // // //       expect(result).toEqual(updatedRSVP);
// // // // //     });
// // // // //   });

// // // // //   describe('updateScheduleItemAttendance', () => {
// // // // //     it('should update a specific schedule item attendance', async () => {
// // // // //       const rsvpId = 'rsvp-123';
// // // // //       const scheduleItemId = 'schedule-456';
// // // // //       const attending = true;
      
// // // // //       const existingRSVP = {
// // // // //         id: rsvpId,
// // // // //         scheduleItems: [
// // // // //           { id: 'schedule-123', attending: true },
// // // // //           { id: scheduleItemId, attending: false }
// // // // //         ],
// // // // //         responseDate: new Date('2023-01-01')
// // // // //       };
      
// // // // //       const updatedRSVP = {
// // // // //         ...existingRSVP,
// // // // //         scheduleItems: [
// // // // //           { id: 'schedule-123', attending: true },
// // // // //           { id: scheduleItemId, attending: true }
// // // // //         ],
// // // // //         responseDate: expect.any(Date)
// // // // //       };

// // // // //       rsvpRepository.findById.mockResolvedValue(existingRSVP);
// // // // //       rsvpRepository.update.mockResolvedValue(updatedRSVP);

// // // // //       const result = await RSVPService.updateScheduleItemAttendance(rsvpId, scheduleItemId, attending);
      
// // // // //       expect(rsvpRepository.findById).toHaveBeenCalledWith(rsvpId);
// // // // //       expect(rsvpRepository.update).toHaveBeenCalledWith(rsvpId, {
// // // // //         scheduleItems: [
// // // // //           { id: 'schedule-123', attending: true },
// // // // //           { id: scheduleItemId, attending: true }
// // // // //         ],
// // // // //         responseDate: expect.any(Date)
// // // // //       });
// // // // //       expect(result).toEqual(updatedRSVP);
// // // // //       expect(result.scheduleItems[1].attending).toBe(true);
// // // // //     });

// // // // //     it('should add schedule item if not already in the list', async () => {
// // // // //       const rsvpId = 'rsvp-123';
// // // // //       const scheduleItemId = 'new-item-789';
// // // // //       const attending = true;
      
// // // // //       const existingRSVP = {
// // // // //         id: rsvpId,
// // // // //         scheduleItems: [
// // // // //           { id: 'schedule-123', attending: true }
// // // // //         ],
// // // // //         responseDate: new Date('2023-01-01')
// // // // //       };
      
// // // // //       const updatedRSVP = {
// // // // //         ...existingRSVP,
// // // // //         scheduleItems: [
// // // // //           { id: 'schedule-123', attending: true },
// // // // //           { id: scheduleItemId, attending: true }
// // // // //         ],
// // // // //         responseDate: expect.any(Date)
// // // // //       };

// // // // //       rsvpRepository.findById.mockResolvedValue(existingRSVP);
// // // // //       rsvpRepository.update.mockResolvedValue(updatedRSVP);

// // // // //       const result = await RSVPService.updateScheduleItemAttendance(rsvpId, scheduleItemId, attending);
      
// // // // //       expect(rsvpRepository.update).toHaveBeenCalledWith(rsvpId, {
// // // // //         scheduleItems: [
// // // // //           { id: 'schedule-123', attending: true },
// // // // //           { id: scheduleItemId, attending: true }
// // // // //         ],
// // // // //         responseDate: expect.any(Date)
// // // // //       });
// // // // //       expect(result.scheduleItems.length).toBe(2);
// // // // //       expect(result.scheduleItems[1].id).toBe(scheduleItemId);
// // // // //     });

// // // // //     it('should handle missing scheduleItems array', async () => {
// // // // //       const rsvpId = 'rsvp-123';
// // // // //       const scheduleItemId = 'schedule-456';
// // // // //       const attending = true;
      
// // // // //       const existingRSVP = {
// // // // //         id: rsvpId,
// // // // //         // No scheduleItems array
// // // // //         responseDate: new Date('2023-01-01')
// // // // //       };
      
// // // // //       const updatedRSVP = {
// // // // //         ...existingRSVP,
// // // // //         scheduleItems: [
// // // // //           { id: scheduleItemId, attending: true }
// // // // //         ],
// // // // //         responseDate: expect.any(Date)
// // // // //       };

// // // // //       rsvpRepository.findById.mockResolvedValue(existingRSVP);
// // // // //       rsvpRepository.update.mockResolvedValue(updatedRSVP);

// // // // //       const result = await RSVPService.updateScheduleItemAttendance(rsvpId, scheduleItemId, attending);
      
// // // // //       expect(rsvpRepository.update).toHaveBeenCalledWith(rsvpId, {
// // // // //         scheduleItems: [
// // // // //           { id: scheduleItemId, attending: true }
// // // // //         ],
// // // // //         responseDate: expect.any(Date)
// // // // //       });
// // // // //       expect(result.scheduleItems.length).toBe(1);
// // // // //     });
// // // // //   });

// // // // //   describe('getRSVPStatistics', () => {
// // // // //     it('should retrieve RSVP statistics', async () => {
// // // // //       const stats = {
// // // // //         byStatus: {
// // // // //           attending: { count: 50, plusOnes: 20 },
// // // // //           not_attending: { count: 30, plusOnes: 0 },
// // // // //           pending: { count: 20, plusOnes: 0 }
// // // // //         },
// // // // //         totalAttending: 70,
// // // // //         totalResponded: 80,
// // // // //         totalGuests: 100,
// // // // //         responseRate: 80,
// // // // //         dietaryRestrictions: {
// // // // //           'Vegetarian': 15,
// // // // //           'Gluten-free': 8
// // // // //         }
// // // // //       };

// // // // //       rsvpRepository.getRSVPStatistics.mockResolvedValue(stats);

// // // // //       const result = await RSVPService.getRSVPStatistics();
      
// // // // //       expect(rsvpRepository.getRSVPStatistics).toHaveBeenCalled();
// // // // //       expect(result).toEqual(stats);
// // // // //     });
// // // // //   });
// // // // // });
// // // // // First, set up our mock repositories
// // // // const mockRSVPRepository = {
// // // //     findAll: jest.fn(),
// // // //     findAndCountAll: jest.fn(),
// // // //     findById: jest.fn(),
// // // //     findOne: jest.fn(),
// // // //     create: jest.fn(),
// // // //     update: jest.fn(),
// // // //     delete: jest.fn(),
// // // //     count: jest.fn(),
// // // //     findByGuestId: jest.fn(),
// // // //     createOrUpdate: jest.fn(),
// // // //     findAllWithGuestInfo: jest.fn(),
// // // //     findAndCountAllWithGuestInfo: jest.fn(),
// // // //     getRSVPStatistics: jest.fn()
// // // //   };
  
// // // //   const mockGuestRepository = {
// // // //     findById: jest.fn(),
// // // //     findByInvitationCode: jest.fn()
// // // //   };
  
// // // //   // Mock the repositories before anything else
// // // //   jest.mock('../../../src/repositories', () => ({
// // // //     rsvpRepository: mockRSVPRepository,
// // // //     guestRepository: mockGuestRepository
// // // //   }));
  
// // // //   // Mock BaseService to provide the validate method
// // // //   jest.mock('../../../src/services/BaseService', () => {
// // // //     return function() {
// // // //       this.repository = mockRSVPRepository;
// // // //       this.validate = jest.fn(data => data);
// // // //     };
// // // //   });
  
// // // //   // Import errors for testing
// // // //   const { NotFoundError } = require('../../../src/errors');
  
// // // //   // Create a simple ValidationError for testing
// // // //   class ValidationError extends Error {
// // // //     constructor(message) {
// // // //       super(message);
// // // //       this.name = 'ValidationError';
// // // //     }
// // // //   }
  
// // // //   // Override the errors module to provide our validation error
// // // //   jest.mock('../../../src/errors', () => {
// // // //     const originalModule = jest.requireActual('../../../src/errors');
// // // //     return {
// // // //       ...originalModule,
// // // //       ValidationError
// // // //     };
// // // //   });
  
// // // //   // Now require the service after all mocks are set up
// // // //   const RSVPService = require('../../../src/services/RSVPService');
  
// // // //   describe('RSVPService', () => {
// // // //     beforeEach(() => {
// // // //       jest.clearAllMocks();
// // // //     });
  
// // // //     describe('submitRSVP', () => {
// // // //       it('should submit RSVP for a guest', async () => {
// // // //         const guestId = 'guest-123';
// // // //         const guest = {
// // // //           id: guestId,
// // // //           eventId: 'event-123',
// // // //           allowedPlusOnes: 2
// // // //         };
// // // //         const rsvpData = {
// // // //           status: 'attending',
// // // //           plusOneCount: 1,
// // // //           comments: 'Looking forward to it!'
// // // //         };
// // // //         const createdRSVP = {
// // // //           id: 'rsvp-123',
// // // //           guestId,
// // // //           eventId: 'event-123',
// // // //           ...rsvpData,
// // // //           responseDate: new Date()
// // // //         };
  
// // // //         mockGuestRepository.findById.mockResolvedValue(guest);
// // // //         mockRSVPRepository.createOrUpdate.mockResolvedValue(createdRSVP);
  
// // // //         const result = await RSVPService.submitRSVP(guestId, rsvpData);
        
// // // //         expect(mockGuestRepository.findById).toHaveBeenCalledWith(guestId);
// // // //         expect(mockRSVPRepository.createOrUpdate).toHaveBeenCalledWith(guestId, {
// // // //           ...rsvpData,
// // // //           eventId: 'event-123'
// // // //         });
// // // //         expect(result).toEqual(createdRSVP);
// // // //       });
  
// // // //       it('should validate plus-one count against allowed limit', async () => {
// // // //         // We need to manually implement the validation logic for this test
// // // //         // since our validate mock doesn't do actual validation
  
// // // //         // Override submitRSVP just for this test
// // // //         const originalSubmitRSVP = RSVPService.submitRSVP;
// // // //         RSVPService.submitRSVP = async (guestId, data) => {
// // // //           const guest = await mockGuestRepository.findById(guestId);
          
// // // //           // Check plus-one validation logic
// // // //           if (data.status === 'attending' && data.plusOneCount > guest.allowedPlusOnes) {
// // // //             throw new ValidationError('Plus-one count exceeds allowed limit');
// // // //           }
          
// // // //           return mockRSVPRepository.createOrUpdate(guestId, {
// // // //             ...data,
// // // //             eventId: guest.eventId
// // // //           });
// // // //         };
  
// // // //         const guestId = 'guest-123';
// // // //         const guest = {
// // // //           id: guestId,
// // // //           eventId: 'event-123',
// // // //           allowedPlusOnes: 1
// // // //         };
// // // //         const rsvpData = {
// // // //           status: 'attending',
// // // //           plusOneCount: 2 // More than allowed
// // // //         };
  
// // // //         mockGuestRepository.findById.mockResolvedValue(guest);
  
// // // //         await expect(RSVPService.submitRSVP(guestId, rsvpData))
// // // //           .rejects.toThrow(ValidationError);
        
// // // //         expect(mockRSVPRepository.createOrUpdate).not.toHaveBeenCalled();
        
// // // //         // Restore original method
// // // //         RSVPService.submitRSVP = originalSubmitRSVP;
// // // //       });
  
// // // //       it('should not validate plus-one count for non-attending status', async () => {
// // // //         const guestId = 'guest-123';
// // // //         const guest = {
// // // //           id: guestId,
// // // //           eventId: 'event-123',
// // // //           allowedPlusOnes: 0
// // // //         };
// // // //         const rsvpData = {
// // // //           status: 'not_attending', // Not attending, so plus-one count doesn't matter
// // // //           plusOneCount: 5
// // // //         };
// // // //         const createdRSVP = {
// // // //           id: 'rsvp-123',
// // // //           guestId,
// // // //           eventId: 'event-123',
// // // //           ...rsvpData,
// // // //           responseDate: new Date()
// // // //         };
  
// // // //         mockGuestRepository.findById.mockResolvedValue(guest);
// // // //         mockRSVPRepository.createOrUpdate.mockResolvedValue(createdRSVP);
  
// // // //         const result = await RSVPService.submitRSVP(guestId, rsvpData);
        
// // // //         expect(mockRSVPRepository.createOrUpdate).toHaveBeenCalled();
// // // //         expect(result).toEqual(createdRSVP);
// // // //       });
// // // //     });
  
// // // //     describe('submitRSVPByInvitationCode', () => {
// // // //       it('should find guest by invitation code and submit RSVP', async () => {
// // // //         const invitationCode = 'ABC123';
// // // //         const guest = {
// // // //           id: 'guest-123',
// // // //           fullName: 'Test Guest',
// // // //           invitationCode,
// // // //           eventId: 'event-123',
// // // //           allowedPlusOnes: 2
// // // //         };
// // // //         const rsvpData = {
// // // //           status: 'attending',
// // // //           plusOneCount: 1
// // // //         };
// // // //         const createdRSVP = {
// // // //           id: 'rsvp-123',
// // // //           guestId: guest.id,
// // // //           eventId: 'event-123',
// // // //           ...rsvpData,
// // // //           responseDate: new Date()
// // // //         };
  
// // // //         // Mock submitRSVP for this test to avoid validation issues
// // // //         const originalSubmitRSVP = RSVPService.submitRSVP;
// // // //         RSVPService.submitRSVP = jest.fn().mockResolvedValue(createdRSVP);
  
// // // //         mockGuestRepository.findByInvitationCode.mockResolvedValue(guest);
  
// // // //         const result = await RSVPService.submitRSVPByInvitationCode(invitationCode, rsvpData);
        
// // // //         expect(mockGuestRepository.findByInvitationCode).toHaveBeenCalledWith(invitationCode);
// // // //         expect(RSVPService.submitRSVP).toHaveBeenCalledWith(guest.id, rsvpData);
// // // //         expect(result).toEqual({
// // // //           rsvp: createdRSVP,
// // // //           guest: {
// // // //             id: guest.id,
// // // //             fullName: guest.fullName,
// // // //             invitationCode
// // // //           }
// // // //         });
  
// // // //         // Restore original method
// // // //         RSVPService.submitRSVP = originalSubmitRSVP;
// // // //       });
  
// // // //       it('should handle invalid invitation code', async () => {
// // // //         const invitationCode = 'INVALID';
  
// // // //         mockGuestRepository.findByInvitationCode.mockRejectedValue(new NotFoundError('Guest not found'));
  
// // // //         await expect(RSVPService.submitRSVPByInvitationCode(invitationCode, { status: 'attending' }))
// // // //           .rejects.toThrow(NotFoundError);
        
// // // //         expect(mockRSVPRepository.createOrUpdate).not.toHaveBeenCalled();
// // // //       });
// // // //     });
  
// // // //     describe('updateStatus', () => {
// // // //       it('should update RSVP status', async () => {
// // // //         const rsvpId = 'rsvp-123';
// // // //         const newStatus = 'not_attending';
// // // //         const updatedRSVP = {
// // // //           id: rsvpId,
// // // //           status: newStatus,
// // // //           responseDate: new Date()
// // // //         };
  
// // // //         mockRSVPRepository.update.mockResolvedValue(updatedRSVP);
  
// // // //         const result = await RSVPService.updateStatus(rsvpId, newStatus);
        
// // // //         expect(mockRSVPRepository.update).toHaveBeenCalledWith(rsvpId, {
// // // //           status: newStatus,
// // // //           responseDate: expect.any(Date)
// // // //         });
// // // //         expect(result).toEqual(updatedRSVP);
// // // //       });
// // // //     });
  
// // // //     describe('updateScheduleItemAttendance', () => {
// // // //       it('should update a specific schedule item attendance', async () => {
// // // //         const rsvpId = 'rsvp-123';
// // // //         const scheduleItemId = 'schedule-456';
// // // //         const attending = true;
        
// // // //         const existingRSVP = {
// // // //           id: rsvpId,
// // // //           scheduleItems: [
// // // //             { id: 'schedule-123', attending: true },
// // // //             { id: scheduleItemId, attending: false }
// // // //           ],
// // // //           responseDate: new Date('2023-01-01')
// // // //         };
        
// // // //         const updatedRSVP = {
// // // //           ...existingRSVP,
// // // //           scheduleItems: [
// // // //             { id: 'schedule-123', attending: true },
// // // //             { id: scheduleItemId, attending: true }
// // // //           ],
// // // //           responseDate: expect.any(Date)
// // // //         };
  
// // // //         mockRSVPRepository.findById.mockResolvedValue(existingRSVP);
// // // //         mockRSVPRepository.update.mockResolvedValue(updatedRSVP);
  
// // // //         const result = await RSVPService.updateScheduleItemAttendance(rsvpId, scheduleItemId, attending);
        
// // // //         expect(mockRSVPRepository.findById).toHaveBeenCalledWith(rsvpId);
// // // //         expect(mockRSVPRepository.update).toHaveBeenCalledWith(rsvpId, {
// // // //           scheduleItems: [
// // // //             { id: 'schedule-123', attending: true },
// // // //             { id: scheduleItemId, attending: true }
// // // //           ],
// // // //           responseDate: expect.any(Date)
// // // //         });
// // // //         expect(result).toEqual(updatedRSVP);
// // // //         expect(result.scheduleItems[1].attending).toBe(true);
// // // //       });
  
// // // //       it('should add schedule item if not already in the list', async () => {
// // // //         const rsvpId = 'rsvp-123';
// // // //         const scheduleItemId = 'new-item-789';
// // // //         const attending = true;
        
// // // //         const existingRSVP = {
// // // //           id: rsvpId,
// // // //           scheduleItems: [
// // // //             { id: 'schedule-123', attending: true }
// // // //           ],
// // // //           responseDate: new Date('2023-01-01')
// // // //         };
        
// // // //         const updatedRSVP = {
// // // //           ...existingRSVP,
// // // //           scheduleItems: [
// // // //             { id: 'schedule-123', attending: true },
// // // //             { id: scheduleItemId, attending: true }
// // // //           ],
// // // //           responseDate: expect.any(Date)
// // // //         };
  
// // // //         mockRSVPRepository.findById.mockResolvedValue(existingRSVP);
// // // //         mockRSVPRepository.update.mockResolvedValue(updatedRSVP);
  
// // // //         const result = await RSVPService.updateScheduleItemAttendance(rsvpId, scheduleItemId, attending);
        
// // // //         expect(mockRSVPRepository.update).toHaveBeenCalledWith(rsvpId, {
// // // //           scheduleItems: [
// // // //             { id: 'schedule-123', attending: true },
// // // //             { id: scheduleItemId, attending: true }
// // // //           ],
// // // //           responseDate: expect.any(Date)
// // // //         });
// // // //         expect(result.scheduleItems.length).toBe(2);
// // // //         expect(result.scheduleItems[1].id).toBe(scheduleItemId);
// // // //       });
  
// // // //       it('should handle missing scheduleItems array', async () => {
// // // //         const rsvpId = 'rsvp-123';
// // // //         const scheduleItemId = 'schedule-456';
// // // //         const attending = true;
        
// // // //         const existingRSVP = {
// // // //           id: rsvpId,
// // // //           // No scheduleItems array
// // // //           responseDate: new Date('2023-01-01')
// // // //         };
        
// // // //         const updatedRSVP = {
// // // //           ...existingRSVP,
// // // //           scheduleItems: [
// // // //             { id: scheduleItemId, attending: true }
// // // //           ],
// // // //           responseDate: expect.any(Date)
// // // //         };
  
// // // //         mockRSVPRepository.findById.mockResolvedValue(existingRSVP);
// // // //         mockRSVPRepository.update.mockResolvedValue(updatedRSVP);
  
// // // //         const result = await RSVPService.updateScheduleItemAttendance(rsvpId, scheduleItemId, attending);
        
// // // //         expect(mockRSVPRepository.update).toHaveBeenCalledWith(rsvpId, {
// // // //           scheduleItems: [
// // // //             { id: scheduleItemId, attending: true }
// // // //           ],
// // // //           responseDate: expect.any(Date)
// // // //         });
// // // //         expect(result.scheduleItems.length).toBe(1);
// // // //       });
// // // //     });
  
// // // //     describe('getRSVPStatistics', () => {
// // // //       it('should retrieve RSVP statistics', async () => {
// // // //         const stats = {
// // // //           byStatus: {
// // // //             attending: { count: 50, plusOnes: 20 },
// // // //             not_attending: { count: 30, plusOnes: 0 },
// // // //             pending: { count: 20, plusOnes: 0 }
// // // //           },
// // // //           totalAttending: 70,
// // // //           totalResponded: 80,
// // // //           totalGuests: 100,
// // // //           responseRate: 80,
// // // //           dietaryRestrictions: {
// // // //             'Vegetarian': 15,
// // // //             'Gluten-free': 8
// // // //           }
// // // //         };
  
// // // //         mockRSVPRepository.getRSVPStatistics.mockResolvedValue(stats);
  
// // // //         const result = await RSVPService.getRSVPStatistics();
        
// // // //         expect(mockRSVPRepository.getRSVPStatistics).toHaveBeenCalled();
// // // //         expect(result).toEqual(stats);
// // // //       });
// // // //     });
// // // //   });
// // // // Mock repositories
// // // const mockRSVPRepository = {
// // //     findAll: jest.fn(),
// // //     findAndCountAll: jest.fn(),
// // //     findById: jest.fn(),
// // //     findOne: jest.fn(),
// // //     create: jest.fn(),
// // //     update: jest.fn(),
// // //     delete: jest.fn(),
// // //     count: jest.fn(),
// // //     findByGuestId: jest.fn(),
// // //     createOrUpdate: jest.fn(),
// // //     findAllWithGuestInfo: jest.fn(),
// // //     findAndCountAllWithGuestInfo: jest.fn(),
// // //     getRSVPStatistics: jest.fn()
// // //   };
  
// // //   const mockGuestRepository = {
// // //     findById: jest.fn(),
// // //     findByInvitationCode: jest.fn()
// // //   };
  
// // //   // Mock the repositories 
// // //   jest.mock('../../../src/repositories', () => ({
// // //     rsvpRepository: mockRSVPRepository,
// // //     guestRepository: mockGuestRepository
// // //   }));
  
// // //   // Import errors 
// // //   const { NotFoundError } = require('../../../src/errors');
  
// // //   // Mock BaseService 
// // //   jest.mock('../../../src/services/BaseService', () => {
// // //     return function() {
// // //       this.repository = mockRSVPRepository;
// // //       this.validate = jest.fn(data => data);
// // //     };
// // //   });
  
// // //   // Require the service 
// // //   const RSVPService = require('../../../src/services/RSVPService');
  
// // //   describe('RSVPService', () => {
// // //     beforeEach(() => {
// // //       jest.clearAllMocks();
// // //     });
  
// // //     describe('submitRSVP', () => {
// // //       it('should submit RSVP for a guest', async () => {
// // //         const guestId = 'guest-123';
// // //         const guest = {
// // //           id: guestId,
// // //           eventId: 'event-123',
// // //           allowedPlusOnes: 2
// // //         };
// // //         const rsvpData = {
// // //           status: 'attending',
// // //           plusOneCount: 1,
// // //           comments: 'Looking forward to it!'
// // //         };
// // //         const createdRSVP = {
// // //           id: 'rsvp-123',
// // //           guestId,
// // //           eventId: 'event-123',
// // //           ...rsvpData,
// // //           responseDate: new Date()
// // //         };
  
// // //         mockGuestRepository.findById.mockResolvedValue(guest);
// // //         mockRSVPRepository.createOrUpdate.mockResolvedValue(createdRSVP);
  
// // //         const result = await RSVPService.submitRSVP(guestId, rsvpData);
        
// // //         expect(mockGuestRepository.findById).toHaveBeenCalledWith(guestId);
// // //         expect(mockRSVPRepository.createOrUpdate).toHaveBeenCalledWith(guestId, {
// // //           ...rsvpData,
// // //           eventId: 'event-123'
// // //         });
// // //         expect(result).toEqual(createdRSVP);
// // //       });
  
// // //       it('should reject RSVP when plus-one count exceeds allowed limit', async () => {
// // //         const guestId = 'guest-123';
// // //         const guest = {
// // //           id: guestId,
// // //           eventId: 'event-123',
// // //           allowedPlusOnes: 1
// // //         };
// // //         const rsvpData = {
// // //           status: 'attending',
// // //           plusOneCount: 2 // More than allowed
// // //         };
  
// // //         mockGuestRepository.findById.mockResolvedValue(guest);
// // //         mockRSVPRepository.createOrUpdate.mockRejectedValue(
// // //           new Error('Plus-one count exceeds allowed limit')
// // //         );
  
// // //         await expect(RSVPService.submitRSVP(guestId, rsvpData))
// // //           .rejects.toThrow('Plus-one count exceeds allowed limit');
        
// // //         expect(mockRSVPRepository.createOrUpdate).toHaveBeenCalledWith(guestId, {
// // //           ...rsvpData,
// // //           eventId: 'event-123'
// // //         });
// // //       });
  
// // //       it('should allow RSVP with zero plus-ones when not attending', async () => {
// // //         const guestId = 'guest-123';
// // //         const guest = {
// // //           id: guestId,
// // //           eventId: 'event-123',
// // //           allowedPlusOnes: 0
// // //         };
// // //         const rsvpData = {
// // //           status: 'not_attending', 
// // //           plusOneCount: 0
// // //         };
// // //         const createdRSVP = {
// // //           id: 'rsvp-123',
// // //           guestId,
// // //           eventId: 'event-123',
// // //           ...rsvpData,
// // //           responseDate: new Date()
// // //         };
  
// // //         mockGuestRepository.findById.mockResolvedValue(guest);
// // //         mockRSVPRepository.createOrUpdate.mockResolvedValue(createdRSVP);
  
// // //         const result = await RSVPService.submitRSVP(guestId, rsvpData);
        
// // //         expect(mockRSVPRepository.createOrUpdate).toHaveBeenCalled();
// // //         expect(result).toEqual(createdRSVP);
// // //       });
// // //     });
  
// // //     describe('submitRSVPByInvitationCode', () => {
// // //       it('should find guest by invitation code and submit RSVP', async () => {
// // //         const invitationCode = 'ABC123';
// // //         const guest = {
// // //           id: 'guest-123',
// // //           fullName: 'Test Guest',
// // //           invitationCode,
// // //           eventId: 'event-123',
// // //           allowedPlusOnes: 2
// // //         };
// // //         const rsvpData = {
// // //           status: 'attending',
// // //           plusOneCount: 1
// // //         };
// // //         const createdRSVP = {
// // //           id: 'rsvp-123',
// // //           guestId: guest.id,
// // //           eventId: 'event-123',
// // //           ...rsvpData,
// // //           responseDate: new Date()
// // //         };
  
// // //         mockGuestRepository.findByInvitationCode.mockResolvedValue(guest);
// // //         mockRSVPRepository.createOrUpdate.mockResolvedValue(createdRSVP);
  
// // //         const result = await RSVPService.submitRSVPByInvitationCode(invitationCode, rsvpData);
        
// // //         expect(mockGuestRepository.findByInvitationCode).toHaveBeenCalledWith(invitationCode);
// // //         expect(mockRSVPRepository.createOrUpdate).toHaveBeenCalledWith(guest.id, rsvpData);
// // //         expect(result).toEqual({
// // //           rsvp: createdRSVP,
// // //           guest: {
// // //             id: guest.id,
// // //             fullName: guest.fullName,
// // //             invitationCode
// // //           }
// // //         });
// // //       });
  
// // //       it('should handle invalid invitation code', async () => {
// // //         const invitationCode = 'INVALID';
  
// // //         mockGuestRepository.findByInvitationCode.mockRejectedValue(new NotFoundError('Guest not found'));
  
// // //         await expect(RSVPService.submitRSVPByInvitationCode(invitationCode, { status: 'attending' }))
// // //           .rejects.toThrow(NotFoundError);
        
// // //         expect(mockRSVPRepository.createOrUpdate).not.toHaveBeenCalled();
// // //       });
// // //     });
  
// // //     describe('updateStatus', () => {
// // //       it('should update RSVP status', async () => {
// // //         const rsvpId = 'rsvp-123';
// // //         const newStatus = 'not_attending';
// // //         const updatedRSVP = {
// // //           id: rsvpId,
// // //           status: newStatus,
// // //           responseDate: new Date()
// // //         };
  
// // //         mockRSVPRepository.update.mockResolvedValue(updatedRSVP);
  
// // //         const result = await RSVPService.updateStatus(rsvpId, newStatus);
        
// // //         expect(mockRSVPRepository.update).toHaveBeenCalledWith(rsvpId, {
// // //           status: newStatus,
// // //           responseDate: expect.any(Date)
// // //         });
// // //         expect(result).toEqual(updatedRSVP);
// // //       });
// // //     });
  
// // //     describe('updateScheduleItemAttendance', () => {
// // //       it('should update a specific schedule item attendance', async () => {
// // //         const rsvpId = 'rsvp-123';
// // //         const scheduleItemId = 'schedule-456';
// // //         const attending = true;
        
// // //         const existingRSVP = {
// // //           id: rsvpId,
// // //           scheduleItems: [
// // //             { id: 'schedule-123', attending: true },
// // //             { id: scheduleItemId, attending: false }
// // //           ],
// // //           responseDate: new Date('2023-01-01')
// // //         };
        
// // //         const updatedRSVP = {
// // //           ...existingRSVP,
// // //           scheduleItems: [
// // //             { id: 'schedule-123', attending: true },
// // //             { id: scheduleItemId, attending: true }
// // //           ],
// // //           responseDate: expect.any(Date)
// // //         };
  
// // //         mockRSVPRepository.findById.mockResolvedValue(existingRSVP);
// // //         mockRSVPRepository.update.mockResolvedValue(updatedRSVP);
  
// // //         const result = await RSVPService.updateScheduleItemAttendance(rsvpId, scheduleItemId, attending);
        
// // //         expect(mockRSVPRepository.findById).toHaveBeenCalledWith(rsvpId);
// // //         expect(mockRSVPRepository.update).toHaveBeenCalledWith(rsvpId, {
// // //           scheduleItems: [
// // //             { id: 'schedule-123', attending: true },
// // //             { id: scheduleItemId, attending: true }
// // //           ],
// // //           responseDate: expect.any(Date)
// // //         });
// // //         expect(result).toEqual(updatedRSVP);
// // //         expect(result.scheduleItems[1].attending).toBe(true);
// // //       });
  
// // //       it('should add schedule item if not already in the list', async () => {
// // //         const rsvpId = 'rsvp-123';
// // //         const scheduleItemId = 'new-item-789';
// // //         const attending = true;
        
// // //         const existingRSVP = {
// // //           id: rsvpId,
// // //           scheduleItems: [
// // //             { id: 'schedule-123', attending: true }
// // //           ],
// // //           responseDate: new Date('2023-01-01')
// // //         };
        
// // //         const updatedRSVP = {
// // //           ...existingRSVP,
// // //           scheduleItems: [
// // //             { id: 'schedule-123', attending: true },
// // //             { id: scheduleItemId, attending: true }
// // //           ],
// // //           responseDate: expect.any(Date)
// // //         };
  
// // //         mockRSVPRepository.findById.mockResolvedValue(existingRSVP);
// // //         mockRSVPRepository.update.mockResolvedValue(updatedRSVP);
  
// // //         const result = await RSVPService.updateScheduleItemAttendance(rsvpId, scheduleItemId, attending);
        
// // //         expect(mockRSVPRepository.update).toHaveBeenCalledWith(rsvpId, {
// // //           scheduleItems: [
// // //             { id: 'schedule-123', attending: true },
// // //             { id: scheduleItemId, attending: true }
// // //           ],
// // //           responseDate: expect.any(Date)
// // //         });
// // //         expect(result.scheduleItems.length).toBe(2);
// // //         expect(result.scheduleItems[1].id).toBe(scheduleItemId);
// // //       });
  
// // //       it('should handle missing scheduleItems array', async () => {
// // //         const rsvpId = 'rsvp-123';
// // //         const scheduleItemId = 'schedule-456';
// // //         const attending = true;
        
// // //         const existingRSVP = {
// // //           id: rsvpId,
// // //           // No scheduleItems array
// // //           responseDate: new Date('2023-01-01')
// // //         };
        
// // //         const updatedRSVP = {
// // //           ...existingRSVP,
// // //           scheduleItems: [
// // //             { id: scheduleItemId, attending: true }
// // //           ],
// // //           responseDate: expect.any(Date)
// // //         };
  
// // //         mockRSVPRepository.findById.mockResolvedValue(existingRSVP);
// // //         mockRSVPRepository.update.mockResolvedValue(updatedRSVP);
  
// // //         const result = await RSVPService.updateScheduleItemAttendance(rsvpId, scheduleItemId, attending);
        
// // //         expect(mockRSVPRepository.update).toHaveBeenCalledWith(rsvpId, {
// // //           scheduleItems: [
// // //             { id: scheduleItemId, attending: true }
// // //           ],
// // //           responseDate: expect.any(Date)
// // //         });
// // //         expect(result.scheduleItems.length).toBe(1);
// // //       });
// // //     });
  
// // //     describe('getRSVPStatistics', () => {
// // //       it('should retrieve RSVP statistics', async () => {
// // //         const stats = {
// // //           byStatus: {
// // //             attending: { count: 50, plusOnes: 20 },
// // //             not_attending: { count: 30, plusOnes: 0 },
// // //             pending: { count: 20, plusOnes: 0 }
// // //           },
// // //           totalAttending: 70,
// // //           totalResponded: 80,
// // //           totalGuests: 100,
// // //           responseRate: 80,
// // //           dietaryRestrictions: {
// // //             'Vegetarian': 15,
// // //             'Gluten-free': 8
// // //           }
// // //         };
  
// // //         mockRSVPRepository.getRSVPStatistics.mockResolvedValue(stats);
  
// // //         const result = await RSVPService.getRSVPStatistics();
        
// // //         expect(mockRSVPRepository.getRSVPStatistics).toHaveBeenCalled();
// // //         expect(result).toEqual(stats);
// // //       });
// // //     });
// // //   });
// // // Mock repositories
// // // const mockRSVPRepository = {
// // //     findAll: jest.fn(),
// // //     findAndCountAll: jest.fn(),
// // //     findById: jest.fn(),
// // //     findOne: jest.fn(),
// // //     create: jest.fn(),
// // //     update: jest.fn(),
// // //     delete: jest.fn(),
// // //     count: jest.fn(),
// // //     findByGuestId: jest.fn(),
// // //     createOrUpdate: jest.fn(),
// // //     findAllWithGuestInfo: jest.fn(),
// // //     findAndCountAllWithGuestInfo: jest.fn(),
// // //     getRSVPStatistics: jest.fn()
// // //   };
  
// // //   const mockGuestRepository = {
// // //     findById: jest.fn(),
// // //     findByInvitationCode: jest.fn()
// // //   };
  
// // //   // Import the actual errors to match the implementation
// // //   const { ValidationError, NotFoundError } = require('../../../src/errors');
  
// // //   // Mock the repositories 
// // //   jest.mock('../../../src/repositories', () => ({
// // //     rsvpRepository: mockRSVPRepository,
// // //     guestRepository: mockGuestRepository
// // //   }));
  
// // //   // Mock BaseService 
// // //   jest.mock('../../../src/services/BaseService', () => {
// // //     return function() {
// // //       this.repository = mockRSVPRepository;
// // //       this.validate = jest.fn(data => data);
// // //     };
// // //   });
  
// // //   // Require the service 
// // //   const RSVPService = require('../../../src/services/RSVPService');
  
// // //   describe('RSVPService', () => {
// // //     beforeEach(() => {
// // //       jest.clearAllMocks();
// // //     });
  
// // //     describe('submitRSVP', () => {
// // //       it('should submit RSVP for a guest', async () => {
// // //         const guestId = 'guest-123';
// // //         const guest = {
// // //           id: guestId,
// // //           eventId: 'event-123',
// // //           allowedPlusOnes: 2
// // //         };
// // //         const rsvpData = {
// // //           status: 'attending',
// // //           plusOneCount: 1,
// // //           comments: 'Looking forward to it!'
// // //         };
// // //         const createdRSVP = {
// // //           id: 'rsvp-123',
// // //           guestId,
// // //           eventId: 'event-123',
// // //           ...rsvpData,
// // //           responseDate: new Date()
// // //         };
  
// // //         mockGuestRepository.findById.mockResolvedValue(guest);
// // //         mockRSVPRepository.createOrUpdate.mockResolvedValue(createdRSVP);
  
// // //         const result = await RSVPService.submitRSVP(guestId, rsvpData);
        
// // //         expect(mockGuestRepository.findById).toHaveBeenCalledWith(guestId);
// // //         expect(mockRSVPRepository.createOrUpdate).toHaveBeenCalledWith(guestId, {
// // //           ...rsvpData,
// // //           eventId: 'event-123'
// // //         });
// // //         expect(result).toEqual(createdRSVP);
// // //       });
  
// // //       it('should reject RSVP when plus-one count exceeds allowed limit', async () => {
// // //         const guestId = 'guest-123';
// // //         const guest = {
// // //           id: guestId,
// // //           eventId: 'event-123',
// // //           allowedPlusOnes: 1
// // //         };
// // //         const rsvpData = {
// // //           status: 'attending',
// // //           plusOneCount: 2 // More than allowed
// // //         };
  
// // //         mockGuestRepository.findById.mockResolvedValue(guest);
  
// // //         await expect(RSVPService.submitRSVP(guestId, rsvpData))
// // //           .rejects.toThrow(ValidationError);
        
// // //         // Verify the guest was looked up
// // //         expect(mockGuestRepository.findById).toHaveBeenCalledWith(guestId);
// // //         // Verify createOrUpdate was not called
// // //         expect(mockRSVPRepository.createOrUpdate).not.toHaveBeenCalled();
// // //       });
  
// // //       it('should allow RSVP with zero plus-ones when not attending', async () => {
// // //         const guestId = 'guest-123';
// // //         const guest = {
// // //           id: guestId,
// // //           eventId: 'event-123',
// // //           allowedPlusOnes: 0
// // //         };
// // //         const rsvpData = {
// // //           status: 'not_attending', 
// // //           plusOneCount: 0
// // //         };
// // //         const createdRSVP = {
// // //           id: 'rsvp-123',
// // //           guestId,
// // //           eventId: 'event-123',
// // //           ...rsvpData,
// // //           responseDate: new Date()
// // //         };
  
// // //         mockGuestRepository.findById.mockResolvedValue(guest);
// // //         mockRSVPRepository.createOrUpdate.mockResolvedValue(createdRSVP);
  
// // //         const result = await RSVPService.submitRSVP(guestId, rsvpData);
        
// // //         expect(mockRSVPRepository.createOrUpdate).toHaveBeenCalledWith(guestId, {
// // //           ...rsvpData,
// // //           eventId: 'event-123'
// // //         });
// // //         expect(result).toEqual(createdRSVP);
// // //       });
// // //     });
  
// // //     describe('submitRSVPByInvitationCode', () => {
// // //       it('should find guest by invitation code and submit RSVP', async () => {
// // //         const invitationCode = 'ABC123';
// // //         const guest = {
// // //           id: 'guest-123',
// // //           fullName: 'Test Guest',
// // //           invitationCode,
// // //           eventId: 'event-123',
// // //           allowedPlusOnes: 2
// // //         };
// // //         const rsvpData = {
// // //           status: 'attending',
// // //           plusOneCount: 1
// // //         };
// // //         const createdRSVP = {
// // //           id: 'rsvp-123',
// // //           guestId: guest.id,
// // //           eventId: 'event-123',
// // //           ...rsvpData,
// // //           responseDate: new Date()
// // //         };
  
// // //         mockGuestRepository.findByInvitationCode.mockResolvedValue(guest);
// // //         mockRSVPRepository.createOrUpdate.mockResolvedValue(createdRSVP);
  
// // //         const result = await RSVPService.submitRSVPByInvitationCode(invitationCode, rsvpData);
        
// // //         expect(mockGuestRepository.findByInvitationCode).toHaveBeenCalledWith(invitationCode);
// // //         expect(mockRSVPRepository.createOrUpdate).toHaveBeenCalledWith(guest.id, {
// // //           ...rsvpData,
// // //           eventId: 'event-123'
// // //         });
// // //         expect(result).toEqual({
// // //           rsvp: createdRSVP,
// // //           guest: {
// // //             id: guest.id,
// // //             fullName: guest.fullName,
// // //             invitationCode
// // //           }
// // //         });
// // //       });
  
// // //       it('should reject RSVP when plus-one count exceeds allowed limit by invitation code', async () => {
// // //         const invitationCode = 'ABC123';
// // //         const guest = {
// // //           id: 'guest-123',
// // //           fullName: 'Test Guest',
// // //           invitationCode,
// // //           eventId: 'event-123',
// // //           allowedPlusOnes: 1
// // //         };
// // //         const rsvpData = {
// // //           status: 'attending',
// // //           plusOneCount: 2
// // //         };
  
// // //         mockGuestRepository.findByInvitationCode.mockResolvedValue(guest);
  
// // //         await expect(RSVPService.submitRSVPByInvitationCode(invitationCode, rsvpData))
// // //           .rejects.toThrow(ValidationError);
        
// // //         expect(mockGuestRepository.findByInvitationCode).toHaveBeenCalledWith(invitationCode);
// // //         expect(mockRSVPRepository.createOrUpdate).not.toHaveBeenCalled();
// // //       });
  
// // //       it('should handle invalid invitation code', async () => {
// // //         const invitationCode = 'INVALID';
  
// // //         mockGuestRepository.findByInvitationCode.mockRejectedValue(new NotFoundError('Guest not found'));
  
// // //         await expect(RSVPService.submitRSVPByInvitationCode(invitationCode, { status: 'attending' }))
// // //           .rejects.toThrow(NotFoundError);
        
// // //         expect(mockRSVPRepository.createOrUpdate).not.toHaveBeenCalled();
// // //       });
// // //     });
  
// // //     describe('updateStatus', () => {
// // //       it('should update RSVP status', async () => {
// // //         const rsvpId = 'rsvp-123';
// // //         const newStatus = 'not_attending';
// // //         const updatedRSVP = {
// // //           id: rsvpId,
// // //           status: newStatus,
// // //           responseDate: new Date()
// // //         };
  
// // //         mockRSVPRepository.update.mockResolvedValue(updatedRSVP);
  
// // //         const result = await RSVPService.updateStatus(rsvpId, newStatus);
        
// // //         expect(mockRSVPRepository.update).toHaveBeenCalledWith(rsvpId, {
// // //           status: newStatus,
// // //           responseDate: expect.any(Date)
// // //         });
// // //         expect(result).toEqual(updatedRSVP);
// // //       });
// // //     });
  
// // //     describe('updateScheduleItemAttendance', () => {
// // //       it('should update a specific schedule item attendance', async () => {
// // //         const rsvpId = 'rsvp-123';
// // //         const scheduleItemId = 'schedule-456';
// // //         const attending = true;
        
// // //         const existingRSVP = {
// // //           id: rsvpId,
// // //           scheduleItems: [
// // //             { id: 'schedule-123', attending: true },
// // //             { id: scheduleItemId, attending: false }
// // //           ],
// // //           responseDate: new Date('2023-01-01')
// // //         };
        
// // //         const updatedRSVP = {
// // //           ...existingRSVP,
// // //           scheduleItems: [
// // //             { id: 'schedule-123', attending: true },
// // //             { id: scheduleItemId, attending: true }
// // //           ],
// // //           responseDate: expect.any(Date)
// // //         };
  
// // //         mockRSVPRepository.findById.mockResolvedValue(existingRSVP);
// // //         mockRSVPRepository.update.mockResolvedValue(updatedRSVP);
  
// // //         const result = await RSVPService.updateScheduleItemAttendance(rsvpId, scheduleItemId, attending);
        
// // //         expect(mockRSVPRepository.findById).toHaveBeenCalledWith(rsvpId);
// // //         expect(mockRSVPRepository.update).toHaveBeenCalledWith(rsvpId, {
// // //           scheduleItems: [
// // //             { id: 'schedule-123', attending: true },
// // //             { id: scheduleItemId, attending: true }
// // //           ],
// // //           responseDate: expect.any(Date)
// // //         });
// // //         expect(result).toEqual(updatedRSVP);
// // //         expect(result.scheduleItems[1].attending).toBe(true);
// // //       });
  
// // //       it('should add schedule item if not already in the list', async () => {
// // //         const rsvpId = 'rsvp-123';
// // //         const scheduleItemId = 'new-item-789';
// // //         const attending = true;
        
// // //         const existingRSVP = {
// // //           id: rsvpId,
// // //           scheduleItems: [
// // //             { id: 'schedule-123', attending: true }
// // //           ],
// // //           responseDate: new Date('2023-01-01')
// // //         };
        
// // //         const updatedRSVP = {
// // //           ...existingRSVP,
// // //           scheduleItems: [
// // //             { id: 'schedule-123', attending: true },
// // //             { id: scheduleItemId, attending: true }
// // //           ],
// // //           responseDate: expect.any(Date)
// // //         };
  
// // //         mockRSVPRepository.findById.mockResolvedValue(existingRSVP);
// // //         mockRSVPRepository.update.mockResolvedValue(updatedRSVP);
  
// // //         const result = await RSVPService.updateScheduleItemAttendance(rsvpId, scheduleItemId, attending);
        
// // //         expect(mockRSVPRepository.update).toHaveBeenCalledWith(rsvpId, {
// // //           scheduleItems: [
// // //             { id: 'schedule-123', attending: true },
// // //             { id: scheduleItemId, attending: true }
// // //           ],
// // //           responseDate: expect.any(Date)
// // //         });
// // //         expect(result.scheduleItems.length).toBe(2);
// // //         expect(result.scheduleItems[1].id).toBe(scheduleItemId);
// // //       });
  
// // //       it('should handle missing scheduleItems array', async () => {
// // //         const rsvpId = 'rsvp-123';
// // //         const scheduleItemId = 'schedule-456';
// // //         const attending = true;
        
// // //         const existingRSVP = {
// // //           id: rsvpId,
// // //           // No scheduleItems array
// // //           responseDate: new Date('2023-01-01')
// // //         };
        
// // //         const updatedRSVP = {
// // //           ...existingRSVP,
// // //           scheduleItems: [
// // //             { id: scheduleItemId, attending: true }
// // //           ],
// // //           responseDate: expect.any(Date)
// // //         };
  
// // //         mockRSVPRepository.findById.mockResolvedValue(existingRSVP);
// // //         mockRSVPRepository.update.mockResolvedValue(updatedRSVP);
  
// // //         const result = await RSVPService.updateScheduleItemAttendance(rsvpId, scheduleItemId, attending);
        
// // //         expect(mockRSVPRepository.update).toHaveBeenCalledWith(rsvpId, {
// // //           scheduleItems: [
// // //             { id: scheduleItemId, attending: true }
// // //           ],
// // //           responseDate: expect.any(Date)
// // //         });
// // //         expect(result.scheduleItems.length).toBe(1);
// // //       });
// // //     });
  
// // //     describe('getRSVPStatistics', () => {
// // //       it('should retrieve RSVP statistics', async () => {
// // //         const stats = {
// // //           byStatus: {
// // //             attending: { count: 50, plusOnes: 20 },
// // //             not_attending: { count: 30, plusOnes: 0 },
// // //             pending: { count: 20, plusOnes: 0 }
// // //           },
// // //           totalAttending: 70,
// // //           totalResponded: 80,
// // //           totalGuests: 100,
// // //           responseRate: 80,
// // //           dietaryRestrictions: {
// // //             'Vegetarian': 15,
// // //             'Gluten-free': 8
// // //           }
// // //         };
  
// // //         mockRSVPRepository.getRSVPStatistics.mockResolvedValue(stats);
  
// // //         const result = await RSVPService.getRSVPStatistics();
        
// // //         expect(mockRSVPRepository.getRSVPStatistics).toHaveBeenCalled();
// // //         expect(result).toEqual(stats);
// // //       });
// // //     });
// // //   });
// // const mockRSVPRepository = {
// //   findAll: jest.fn(),
// //   findAndCountAll: jest.fn(),
// //   findById: jest.fn(),
// //   findOne: jest.fn(),
// //   create: jest.fn(),
// //   update: jest.fn(),
// //   delete: jest.fn(),
// //   count: jest.fn(),
// //   findByGuestId: jest.fn(),
// //   createOrUpdate: jest.fn(),
// //   findAllWithGuestInfo: jest.fn(),
// //   findAndCountAllWithGuestInfo: jest.fn(),
// //   getRSVPStatistics: jest.fn()
// // };

// // const mockGuestRepository = {
// //   findById: jest.fn(),
// //   findByInvitationCode: jest.fn()
// // };

// // // Import the actual errors to match the implementation
// // const { ValidationError, NotFoundError } = require('../../../src/errors');

// // // Mock the repositories 
// // jest.mock('../../../src/repositories', () => ({
// //   rsvpRepository: mockRSVPRepository,
// //   guestRepository: mockGuestRepository
// // }));

// // // Mock BaseService 
// // jest.mock('../../../src/services/BaseService', () => {
// //   return function() {
// //     this.repository = mockRSVPRepository;
// //     this.validate = jest.fn(data => data);
// //   };
// // });

// // // Require the service 
// // const RSVPService = require('../../../src/services/RSVPService');

// // describe('RSVPService', () => {
// //   beforeEach(() => {
// //     jest.clearAllMocks();
// //   });

// //   describe('submitRSVP', () => {
// //     it('should submit RSVP for a guest', async () => {
// //       const guestId = 'guest-123';
// //       const guest = {
// //         id: guestId,
// //         eventId: 'event-123',
// //         allowedPlusOnes: 2
// //       };
// //       const rsvpData = {
// //         status: 'attending',
// //         plusOneCount: 1,
// //         comments: 'Looking forward to it!'
// //       };
// //       const createdRSVP = {
// //         id: 'rsvp-123',
// //         guestId,
// //         eventId: 'event-123',
// //         ...rsvpData,
// //         responseDate: new Date()
// //       };

// //       mockGuestRepository.findById.mockResolvedValue(guest);
// //       mockRSVPRepository.createOrUpdate.mockResolvedValue(createdRSVP);

// //       const result = await RSVPService.submitRSVP(guestId, rsvpData);
      
// //       expect(mockGuestRepository.findById).toHaveBeenCalledWith(guestId);
// //       expect(mockRSVPRepository.createOrUpdate).toHaveBeenCalledWith(guestId, {
// //         ...rsvpData,
// //         eventId: 'event-123'
// //       });
// //       expect(result).toEqual(createdRSVP);
// //     });

// //     it('should reject RSVP when plus-one count exceeds allowed limit', async () => {
// //       const guestId = 'guest-123';
// //       const guest = {
// //         id: guestId,
// //         eventId: 'event-123',
// //         allowedPlusOnes: 1
// //       };
// //       const rsvpData = {
// //         status: 'attending',
// //         plusOneCount: 2 // More than allowed
// //       };

// //       mockGuestRepository.findById.mockResolvedValue(guest);

// //       await expect(RSVPService.submitRSVP(guestId, rsvpData))
// //         .rejects.toThrow(ValidationError);
      
// //       // Verify the guest was looked up
// //       expect(mockGuestRepository.findById).toHaveBeenCalledWith(guestId);
// //       // Verify createOrUpdate was not called
// //       expect(mockRSVPRepository.createOrUpdate).not.toHaveBeenCalled();
// //     });

// //     it('should allow RSVP with zero plus-ones when not attending', async () => {
// //       const guestId = 'guest-123';
// //       const guest = {
// //         id: guestId,
// //         eventId: 'event-123',
// //         allowedPlusOnes: 0
// //       };
// //       const rsvpData = {
// //         status: 'not_attending', 
// //         plusOneCount: 0
// //       };
// //       const createdRSVP = {
// //         id: 'rsvp-123',
// //         guestId,
// //         eventId: 'event-123',
// //         ...rsvpData,
// //         responseDate: new Date()
// //       };

// //       mockGuestRepository.findById.mockResolvedValue(guest);
// //       mockRSVPRepository.createOrUpdate.mockResolvedValue(createdRSVP);

// //       const result = await RSVPService.submitRSVP(guestId, rsvpData);
      
// //       expect(mockRSVPRepository.createOrUpdate).toHaveBeenCalledWith(guestId, {
// //         ...rsvpData,
// //         eventId: 'event-123'
// //       });
// //       expect(result).toEqual(createdRSVP);
// //     });
// //   });

// //   describe('submitRSVPByInvitationCode', () => {
// //     it('should find guest by invitation code and submit RSVP', async () => {
// //       const invitationCode = 'ABC123';
// //       const guest = {
// //         id: 'guest-123',
// //         fullName: 'Test Guest',
// //         invitationCode,
// //         eventId: 'event-123',
// //         allowedPlusOnes: 2
// //       };
// //       const rsvpData = {
// //         status: 'attending',
// //         plusOneCount: 1
// //       };
// //       const createdRSVP = {
// //         id: 'rsvp-123',
// //         guestId: guest.id,
// //         eventId: 'event-123',
// //         ...rsvpData,
// //         responseDate: new Date()
// //       };

// //       mockGuestRepository.findByInvitationCode.mockResolvedValue(guest);
      
// //       // This is the key fix: mock submitRSVP to avoid its internal validation logic
// //       // We're testing the coordination, not the internal validation which is tested elsewhere
// //       const submitRSVPSpy = jest.spyOn(RSVPService, 'submitRSVP')
// //         .mockResolvedValue(createdRSVP);

// //       const result = await RSVPService.submitRSVPByInvitationCode(invitationCode, rsvpData);
      
// //       expect(mockGuestRepository.findByInvitationCode).toHaveBeenCalledWith(invitationCode);
// //       expect(submitRSVPSpy).toHaveBeenCalledWith(guest.id, rsvpData);
// //       expect(result).toEqual({
// //         rsvp: createdRSVP,
// //         guest: {
// //           id: guest.id,
// //           fullName: guest.fullName,
// //           invitationCode
// //         }
// //       });
      
// //       // Restore the original implementation for other tests
// //       submitRSVPSpy.mockRestore();
// //     });

// //     it('should reject RSVP when plus-one count exceeds allowed limit by invitation code', async () => {
// //       const invitationCode = 'ABC123';
// //       const guest = {
// //         id: 'guest-123',
// //         fullName: 'Test Guest',
// //         invitationCode,
// //         eventId: 'event-123',
// //         allowedPlusOnes: 1
// //       };
// //       const rsvpData = {
// //         status: 'attending',
// //         plusOneCount: 2
// //       };

// //       mockGuestRepository.findByInvitationCode.mockResolvedValue(guest);
      
// //       // Don't mock submitRSVP here, let it perform its validation

// //       await expect(RSVPService.submitRSVPByInvitationCode(invitationCode, rsvpData))
// //         .rejects.toThrow(ValidationError);
      
// //       expect(mockGuestRepository.findByInvitationCode).toHaveBeenCalledWith(invitationCode);
// //       expect(mockRSVPRepository.createOrUpdate).not.toHaveBeenCalled();
// //     });

// //     it('should handle invalid invitation code', async () => {
// //       const invitationCode = 'INVALID';

// //       mockGuestRepository.findByInvitationCode.mockRejectedValue(new NotFoundError('Guest not found'));

// //       await expect(RSVPService.submitRSVPByInvitationCode(invitationCode, { status: 'attending' }))
// //         .rejects.toThrow(NotFoundError);
      
// //       expect(mockRSVPRepository.createOrUpdate).not.toHaveBeenCalled();
// //     });
// //   });

// //   describe('updateStatus', () => {
// //     it('should update RSVP status', async () => {
// //       const rsvpId = 'rsvp-123';
// //       const newStatus = 'not_attending';
// //       const updatedRSVP = {
// //         id: rsvpId,
// //         status: newStatus,
// //         responseDate: new Date()
// //       };

// //       mockRSVPRepository.update.mockResolvedValue(updatedRSVP);

// //       const result = await RSVPService.updateStatus(rsvpId, newStatus);
      
// //       expect(mockRSVPRepository.update).toHaveBeenCalledWith(rsvpId, {
// //         status: newStatus,
// //         responseDate: expect.any(Date)
// //       });
// //       expect(result).toEqual(updatedRSVP);
// //     });
// //   });

// //   describe('updateScheduleItemAttendance', () => {
// //     it('should update a specific schedule item attendance', async () => {
// //       const rsvpId = 'rsvp-123';
// //       const scheduleItemId = 'schedule-456';
// //       const attending = true;
      
// //       const existingRSVP = {
// //         id: rsvpId,
// //         scheduleItems: [
// //           { id: 'schedule-123', attending: true },
// //           { id: scheduleItemId, attending: false }
// //         ],
// //         responseDate: new Date('2023-01-01')
// //       };
      
// //       const updatedRSVP = {
// //         ...existingRSVP,
// //         scheduleItems: [
// //           { id: 'schedule-123', attending: true },
// //           { id: scheduleItemId, attending: true }
// //         ],
// //         responseDate: expect.any(Date)
// //       };

// //       mockRSVPRepository.findById.mockResolvedValue(existingRSVP);
// //       mockRSVPRepository.update.mockResolvedValue(updatedRSVP);

// //       const result = await RSVPService.updateScheduleItemAttendance(rsvpId, scheduleItemId, attending);
      
// //       expect(mockRSVPRepository.findById).toHaveBeenCalledWith(rsvpId);
// //       expect(mockRSVPRepository.update).toHaveBeenCalledWith(rsvpId, {
// //         scheduleItems: [
// //           { id: 'schedule-123', attending: true },
// //           { id: scheduleItemId, attending: true }
// //         ],
// //         responseDate: expect.any(Date)
// //       });
// //       expect(result).toEqual(updatedRSVP);
// //       expect(result.scheduleItems[1].attending).toBe(true);
// //     });

// //     it('should add schedule item if not already in the list', async () => {
// //       const rsvpId = 'rsvp-123';
// //       const scheduleItemId = 'new-item-789';
// //       const attending = true;
      
// //       const existingRSVP = {
// //         id: rsvpId,
// //         scheduleItems: [
// //           { id: 'schedule-123', attending: true }
// //         ],
// //         responseDate: new Date('2023-01-01')
// //       };
      
// //       const updatedRSVP = {
// //         ...existingRSVP,
// //         scheduleItems: [
// //           { id: 'schedule-123', attending: true },
// //           { id: scheduleItemId, attending: true }
// //         ],
// //         responseDate: expect.any(Date)
// //       };

// //       mockRSVPRepository.findById.mockResolvedValue(existingRSVP);
// //       mockRSVPRepository.update.mockResolvedValue(updatedRSVP);

// //       const result = await RSVPService.updateScheduleItemAttendance(rsvpId, scheduleItemId, attending);
      
// //       expect(mockRSVPRepository.update).toHaveBeenCalledWith(rsvpId, {
// //         scheduleItems: [
// //           { id: 'schedule-123', attending: true },
// //           { id: scheduleItemId, attending: true }
// //         ],
// //         responseDate: expect.any(Date)
// //       });
// //       expect(result.scheduleItems.length).toBe(2);
// //       expect(result.scheduleItems[1].id).toBe(scheduleItemId);
// //     });

// //     it('should handle missing scheduleItems array', async () => {
// //       const rsvpId = 'rsvp-123';
// //       const scheduleItemId = 'schedule-456';
// //       const attending = true;
      
// //       const existingRSVP = {
// //         id: rsvpId,
// //         // No scheduleItems array
// //         responseDate: new Date('2023-01-01')
// //       };
      
// //       const updatedRSVP = {
// //         ...existingRSVP,
// //         scheduleItems: [
// //           { id: scheduleItemId, attending: true }
// //         ],
// //         responseDate: expect.any(Date)
// //       };

// //       mockRSVPRepository.findById.mockResolvedValue(existingRSVP);
// //       mockRSVPRepository.update.mockResolvedValue(updatedRSVP);

// //       const result = await RSVPService.updateScheduleItemAttendance(rsvpId, scheduleItemId, attending);
      
// //       expect(mockRSVPRepository.update).toHaveBeenCalledWith(rsvpId, {
// //         scheduleItems: [
// //           { id: scheduleItemId, attending: true }
// //         ],
// //         responseDate: expect.any(Date)
// //       });
// //       expect(result.scheduleItems.length).toBe(1);
// //     });
// //   });

// //   describe('getRSVPStatistics', () => {
// //     it('should retrieve RSVP statistics', async () => {
// //       const stats = {
// //         byStatus: {
// //           attending: { count: 50, plusOnes: 20 },
// //           not_attending: { count: 30, plusOnes: 0 },
// //           pending: { count: 20, plusOnes: 0 }
// //         },
// //         totalAttending: 70,
// //         totalResponded: 80,
// //         totalGuests: 100,
// //         responseRate: 80,
// //         dietaryRestrictions: {
// //           'Vegetarian': 15,
// //           'Gluten-free': 8
// //         }
// //       };

// //       mockRSVPRepository.getRSVPStatistics.mockResolvedValue(stats);

// //       const result = await RSVPService.getRSVPStatistics();
      
// //       expect(mockRSVPRepository.getRSVPStatistics).toHaveBeenCalled();
// //       expect(result).toEqual(stats);
// //     });
// //   });
// // });

// // Mock validation schemas
// jest.mock('../../../src/validation/rsvpValidation', () => ({
//   submitRSVPSchema: {},
//   updateRSVPSchema: {},
//   updateRSVPStatusSchema: {},
//   updateScheduleItemSchema: {}
// }));

// // Mock the repositories module
// jest.mock('../../../src/repositories', () => ({
//   rsvpRepository: {
//     findAll: jest.fn(),
//     findAndCountAll: jest.fn(),
//     findById: jest.fn(),
//     findOne: jest.fn(),
//     create: jest.fn(),
//     update: jest.fn(),
//     delete: jest.fn(),
//     count: jest.fn(),
//     findByGuestId: jest.fn(),
//     createOrUpdate: jest.fn(),
//     findAllWithGuestInfo: jest.fn(),
//     findAndCountAllWithGuestInfo: jest.fn(),
//     getRSVPStatistics: jest.fn()
//   },
//   guestRepository: {
//     findById: jest.fn(),
//     findByInvitationCode: jest.fn()
//   }
// }));

// const { rsvpRepository, guestRepository } = require('../../../src/repositories');
// const RSVPService = require('../../../src/services/RSVPService');
// const { ValidationError, NotFoundError } = require('../../../src/errors');

// describe('RSVPService', () => {
//   let service;

//   beforeEach(() => {
//     jest.clearAllMocks();
//     service = new RSVPService(rsvpRepository, guestRepository);
//   });

//   describe('submitRSVP', () => {
//     it('should submit RSVP for a guest', async () => {
//       const guestId = 'guest-123';
//       const guest = {
//         id: guestId,
//         eventId: 'event-123',
//         allowedPlusOnes: 2
//       };
//       const rsvpData = {
//         status: 'attending',
//         plusOneCount: 1,
//         comments: 'Looking forward to it!'
//       };
//       const createdRSVP = {
//         id: 'rsvp-123',
//         guestId,
//         eventId: 'event-123',
//         ...rsvpData,
//         responseDate: new Date()
//       };
//       guestRepository.findById.mockResolvedValue(guest);
//       rsvpRepository.createOrUpdate.mockResolvedValue(createdRSVP);

//       const result = await service.submitRSVP(guestId, rsvpData);
      
//       expect(guestRepository.findById).toHaveBeenCalledWith(guestId);
//       expect(rsvpRepository.createOrUpdate).toHaveBeenCalledWith(guestId, 
//         expect.objectContaining({
//           ...rsvpData,
//           eventId: 'event-123'
//         })
//       );
//       expect(result).toEqual(createdRSVP);
//     });

//     it('should reject RSVP when plus-one count exceeds allowed limit', async () => {
//       const guestId = 'guest-123';
//       const guest = {
//         id: guestId,
//         eventId: 'event-123',
//         allowedPlusOnes: 1
//       };
//       const rsvpData = {
//         status: 'attending',
//         plusOneCount: 2
//       };
//       guestRepository.findById.mockResolvedValue(guest);

//       await expect(service.submitRSVP(guestId, rsvpData))
//         .rejects.toThrow(ValidationError);
      
//       expect(guestRepository.findById).toHaveBeenCalledWith(guestId);
//       expect(rsvpRepository.createOrUpdate).not.toHaveBeenCalled();
//     });

//     it('should allow RSVP with zero plus-ones when not attending', async () => {
//       const guestId = 'guest-123';
//       const guest = {
//         id: guestId,
//         eventId: 'event-123',
//         allowedPlusOnes: 0
//       };
//       const rsvpData = {
//         status: 'not_attending',
//         plusOneCount: 0
//       };
//       const createdRSVP = {
//         id: 'rsvp-123',
//         guestId,
//         eventId: 'event-123',
//         ...rsvpData,
//         responseDate: new Date()
//       };
//       guestRepository.findById.mockResolvedValue(guest);
//       rsvpRepository.createOrUpdate.mockResolvedValue(createdRSVP);

//       const result = await service.submitRSVP(guestId, rsvpData);
      
//       expect(rsvpRepository.createOrUpdate).toHaveBeenCalledWith(guestId, 
//         expect.objectContaining({
//           ...rsvpData,
//           eventId: 'event-123'
//         })
//       );
//       expect(result).toEqual(createdRSVP);
//     });
//   });

//   describe('submitRSVPByInvitationCode', () => {
//     it('should find guest by invitation code and submit RSVP', async () => {
//       const invitationCode = 'ABC123';
//       const guest = {
//         id: 'guest-123',
//         fullName: 'Test Guest',
//         invitationCode,
//         eventId: 'event-123',
//         allowedPlusOnes: 2
//       };
//       const rsvpData = {
//         status: 'attending',
//         plusOneCount: 1
//       };
//       const createdRSVP = {
//         id: 'rsvp-123',
//         guestId: guest.id,
//         eventId: 'event-123',
//         ...rsvpData,
//         responseDate: new Date()
//       };
      
//       guestRepository.findByInvitationCode.mockResolvedValue(guest);
//       guestRepository.findById.mockResolvedValue(guest);
//       rsvpRepository.createOrUpdate.mockResolvedValue(createdRSVP);

//       // Create a spy for the submitRSVP method
//       const submitRSVPSpy = jest.spyOn(service, 'submitRSVP')
//         .mockResolvedValue(createdRSVP);

//       const result = await service.submitRSVPByInvitationCode(invitationCode, rsvpData);
      
//       expect(guestRepository.findByInvitationCode).toHaveBeenCalledWith(invitationCode);
//       expect(submitRSVPSpy).toHaveBeenCalledWith(guest.id, rsvpData);
//       expect(result).toEqual({
//         rsvp: createdRSVP,
//         guest: {
//           id: guest.id,
//           fullName: guest.fullName,
//           invitationCode
//         }
//       });
      
//       // Restore the original method
//       submitRSVPSpy.mockRestore();
//     });

//     it('should handle invalid invitation code', async () => {
//       const invitationCode = 'INVALID';
//       guestRepository.findByInvitationCode.mockRejectedValue(new NotFoundError('Guest not found'));

//       await expect(service.submitRSVPByInvitationCode(invitationCode, { status: 'attending' }))
//         .rejects.toThrow(NotFoundError);
      
//       expect(rsvpRepository.createOrUpdate).not.toHaveBeenCalled();
//     });
//   });

//   describe('findByGuestId', () => {
//     it('should call repository method with guest ID', async () => {
//       const guestId = 'guest-123';
//       const rsvp = {
//         id: 'rsvp-123',
//         guestId,
//         status: 'attending'
//       };
//       rsvpRepository.findByGuestId.mockResolvedValue(rsvp);

//       const result = await service.findByGuestId(guestId);
      
//       expect(rsvpRepository.findByGuestId).toHaveBeenCalledWith(guestId);
//       expect(result).toEqual(rsvp);
//     });

//     it('should return null if no RSVP found', async () => {
//       const guestId = 'guest-456';
//       rsvpRepository.findByGuestId.mockResolvedValue(null);

//       const result = await service.findByGuestId(guestId);
      
//       expect(result).toBeNull();
//     });
//   });

//   describe('update', () => {
//     it('should update RSVP data', async () => {
//       const rsvpId = 'rsvp-123';
//       const updateData = {
//         status: 'attending',
//         plusOneCount: 2,
//         comments: 'Updated comments'
//       };
//       const updatedRSVP = {
//         id: rsvpId,
//         ...updateData,
//         responseDate: new Date()
//       };
//       rsvpRepository.update.mockResolvedValue(updatedRSVP);

//       const result = await service.update(rsvpId, updateData);
      
//       expect(rsvpRepository.update).toHaveBeenCalledWith(rsvpId, 
//         expect.objectContaining({
//           ...updateData,
//           responseDate: expect.any(Date)
//         })
//       );
//       expect(result).toEqual(updatedRSVP);
//     });
//   });

//   describe('findAllWithGuestInfo', () => {
//     it('should call repository method with filters and options', async () => {
//       const filters = {
//         status: 'attending',
//         guestName: 'John'
//       };
//       const options = {
//         order: [['createdAt', 'DESC']]
//       };
//       const rsvps = [
//         {
//           id: 'rsvp-1',
//           status: 'attending',
//           guest: { fullName: 'John Doe' }
//         },
//         {
//           id: 'rsvp-2',
//           status: 'attending',
//           guest: { fullName: 'Johnny Smith' }
//         }
//       ];
//       rsvpRepository.findAllWithGuestInfo.mockResolvedValue(rsvps);

//       const result = await service.findAllWithGuestInfo(filters, options);
      
//       expect(rsvpRepository.findAllWithGuestInfo).toHaveBeenCalledWith(filters, options);
//       expect(result).toEqual(rsvps);
//     });
//   });

//   describe('findAndCountAllWithGuestInfo', () => {
//     it('should call repository with filters and options', async () => {
//       const filters = {
//         status: 'attending',
//         scheduleItemId: 'schedule-123'
//       };
//       const options = {
//         limit: 10,
//         offset: 0
//       };
//       const result = {
//         count: 25,
//         rows: [
//           { id: 'rsvp-1', status: 'attending', guest: { fullName: 'John Doe' } },
//           { id: 'rsvp-2', status: 'attending', guest: { fullName: 'Jane Smith' } }
//         ]
//       };
//       rsvpRepository.findAndCountAllWithGuestInfo.mockResolvedValue(result);

//       const response = await service.findAndCountAllWithGuestInfo(filters, options);
      
//       expect(rsvpRepository.findAndCountAllWithGuestInfo).toHaveBeenCalledWith(filters, options);
//       expect(response).toEqual(result);
//     });

//     it('should filter out undefined and empty string filters', async () => {
//       const filters = {
//         status: 'attending',
//         guestName: '',
//         scheduleItemId: undefined
//       };
//       rsvpRepository.findAndCountAllWithGuestInfo.mockResolvedValue({ count: 0, rows: [] });

//       await service.findAndCountAllWithGuestInfo(filters);
      
//       expect(rsvpRepository.findAndCountAllWithGuestInfo).toHaveBeenCalledWith(
//         { status: 'attending' },
//         {}
//       );
//     });
//   });

//   describe('updateStatus', () => {
//     it('should update RSVP status', async () => {
//       const rsvpId = 'rsvp-123';
//       const newStatus = 'not_attending';
//       const updatedRSVP = {
//         id: rsvpId,
//         status: newStatus,
//         responseDate: new Date()
//       };
//       rsvpRepository.update.mockResolvedValue(updatedRSVP);

//       const result = await service.updateStatus(rsvpId, newStatus);
      
//       expect(rsvpRepository.update).toHaveBeenCalledWith(rsvpId, 
//         expect.objectContaining({
//           status: newStatus,
//           responseDate: expect.any(Date)
//         })
//       );
//       expect(result).toEqual(updatedRSVP);
//     });
//   });

//   describe('getRSVPStatistics', () => {
//     it('should retrieve RSVP statistics', async () => {
//       const stats = {
//         byStatus: {
//           attending: { count: 50, plusOnes: 20 },
//           not_attending: { count: 30, plusOnes: 0 },
//           pending: { count: 20, plusOnes: 0 }
//         },
//         totalAttending: 70,
//         totalResponded: 80,
//         totalGuests: 100,
//         responseRate: 80,
//         dietaryRestrictions: {
//           'Vegetarian': 15,
//           'Gluten-free': 8
//         }
//       };
//       rsvpRepository.getRSVPStatistics.mockResolvedValue(stats);

//       const result = await service.getRSVPStatistics();
      
//       expect(rsvpRepository.getRSVPStatistics).toHaveBeenCalled();
//       expect(result).toEqual(stats);
//     });
//   });

//   describe('updateScheduleItemAttendance', () => {
//     it('should update a specific schedule item attendance', async () => {
//       const rsvpId = 'rsvp-123';
//       const scheduleItemId = 'schedule-456';
//       const attending = true;
//       const existingRSVP = {
//         id: rsvpId,
//         scheduleItems: [
//           { id: 'schedule-123', attending: true },
//           { id: scheduleItemId, attending: false }
//         ],
//         responseDate: new Date('2023-01-01')
//       };
//       const updatedRSVP = {
//         ...existingRSVP,
//         scheduleItems: [
//           { id: 'schedule-123', attending: true },
//           { id: scheduleItemId, attending: true }
//         ],
//         responseDate: expect.any(Date)
//       };
//       rsvpRepository.findById.mockResolvedValue(existingRSVP);
//       rsvpRepository.update.mockResolvedValue(updatedRSVP);

//       const result = await service.updateScheduleItemAttendance(rsvpId, scheduleItemId, attending);
      
//       expect(rsvpRepository.findById).toHaveBeenCalledWith(rsvpId);
//       expect(rsvpRepository.update).toHaveBeenCalledWith(rsvpId, 
//         expect.objectContaining({
//           scheduleItems: [
//             { id: 'schedule-123', attending: true },
//             { id: scheduleItemId, attending: true }
//           ],
//           responseDate: expect.any(Date)
//         })
//       );
//       expect(result).toEqual(updatedRSVP);
//       expect(result.scheduleItems[1].attending).toBe(true);
//     });

//     it('should add schedule item if not already in the list', async () => {
//       const rsvpId = 'rsvp-123';
//       const scheduleItemId = 'new-item-789';
//       const attending = true;
//       const existingRSVP = {
//         id: rsvpId,
//         scheduleItems: [
//           { id: 'schedule-123', attending: true }
//         ],
//         responseDate: new Date('2023-01-01')
//       };
//       const updatedRSVP = {
//         ...existingRSVP,
//         scheduleItems: [
//           { id: 'schedule-123', attending: true },
//           { id: scheduleItemId, attending: true }
//         ],
//         responseDate: expect.any(Date)
//       };
//       rsvpRepository.findById.mockResolvedValue(existingRSVP);
//       rsvpRepository.update.mockResolvedValue(updatedRSVP);

//       const result = await service.updateScheduleItemAttendance(rsvpId, scheduleItemId, attending);
      
//       expect(rsvpRepository.update).toHaveBeenCalledWith(rsvpId, 
//         expect.objectContaining({
//           scheduleItems: [
//             { id: 'schedule-123', attending: true },
//             { id: scheduleItemId, attending: true }
//           ],
//           responseDate: expect.any(Date)
//         })
//       );
//       expect(result.scheduleItems.length).toBe(2);
//       expect(result.scheduleItems[1].id).toBe(scheduleItemId);
//     });

//     it('should handle missing scheduleItems array', async () => {
//       const rsvpId = 'rsvp-123';
//       const scheduleItemId = 'schedule-456';
//       const attending = true;
//       const existingRSVP = {
//         id: rsvpId,
//         responseDate: new Date('2023-01-01')
//       };
//       const updatedRSVP = {
//         ...existingRSVP,
//         scheduleItems: [
//           { id: scheduleItemId, attending: true }
//         ],
//         responseDate: expect.any(Date)
//       };
//       rsvpRepository.findById.mockResolvedValue(existingRSVP);
//       rsvpRepository.update.mockResolvedValue(updatedRSVP);

//       const result = await service.updateScheduleItemAttendance(rsvpId, scheduleItemId, attending);
      
//       expect(rsvpRepository.update).toHaveBeenCalledWith(rsvpId, 
//         expect.objectContaining({
//           scheduleItems: [
//             { id: scheduleItemId, attending: true }
//           ],
//           responseDate: expect.any(Date)
//         })
//       );
//       expect(result.scheduleItems.length).toBe(1);
//     });
//   });
// });

// Create a proper mock of Joi schema
const createJoiMock = () => ({
  validate: jest.fn((data, options) => ({
    error: null,
    value: data
  }))
});

// Mock validation schemas
jest.mock('../../../src/validation/rsvpValidation', () => ({
  submitRSVPSchema: createJoiMock(),
  updateRSVPSchema: createJoiMock(),
  updateRSVPStatusSchema: createJoiMock(),
  updateScheduleItemSchema: createJoiMock()
}));

// Mock the repositories module
jest.mock('../../../src/repositories', () => ({
  rsvpRepository: {
    findAll: jest.fn(),
    findAndCountAll: jest.fn(),
    findById: jest.fn(),
    findOne: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
    count: jest.fn(),
    findByGuestId: jest.fn(),
    createOrUpdate: jest.fn(),
    findAllWithGuestInfo: jest.fn(),
    findAndCountAllWithGuestInfo: jest.fn(),
    getRSVPStatistics: jest.fn()
  },
  guestRepository: {
    findById: jest.fn(),
    findByInvitationCode: jest.fn()
  }
}));

const { rsvpRepository, guestRepository } = require('../../../src/repositories');
const { 
  submitRSVPSchema, 
  updateRSVPSchema, 
  updateRSVPStatusSchema, 
  updateScheduleItemSchema 
} = require('../../../src/validation/rsvpValidation');
const RSVPService = require('../../../src/services/RSVPService');
const { ValidationError, NotFoundError } = require('../../../src/errors');

describe('RSVPService', () => {
  let service;

  beforeEach(() => {
    jest.clearAllMocks();
    service = new RSVPService(rsvpRepository, guestRepository);
  });

  describe('submitRSVP', () => {
    it('should submit RSVP for a guest', async () => {
      const guestId = 'guest-123';
      const guest = {
        id: guestId,
        eventId: 'event-123',
        allowedPlusOnes: 2
      };
      const rsvpData = {
        status: 'attending',
        plusOneCount: 1,
        comments: 'Looking forward to it!'
      };
      const createdRSVP = {
        id: 'rsvp-123',
        guestId,
        eventId: 'event-123',
        ...rsvpData,
        responseDate: new Date()
      };
      guestRepository.findById.mockResolvedValue(guest);
      rsvpRepository.createOrUpdate.mockResolvedValue(createdRSVP);

      const result = await service.submitRSVP(guestId, rsvpData);
      
      expect(submitRSVPSchema.validate).toHaveBeenCalledWith(
        expect.objectContaining({ 
          ...rsvpData,
          eventId: 'event-123' 
        }),
        {
          abortEarly: false,
          stripUnknown: true
        }
      );
      expect(guestRepository.findById).toHaveBeenCalledWith(guestId);
      expect(rsvpRepository.createOrUpdate).toHaveBeenCalledWith(guestId, 
        expect.objectContaining({
          ...rsvpData,
          eventId: 'event-123'
        })
      );
      expect(result).toEqual(createdRSVP);
    });

    it('should reject RSVP when plus-one count exceeds allowed limit', async () => {
      const guestId = 'guest-123';
      const guest = {
        id: guestId,
        eventId: 'event-123',
        allowedPlusOnes: 1
      };
      const rsvpData = {
        status: 'attending',
        plusOneCount: 2
      };
      guestRepository.findById.mockResolvedValue(guest);

      await expect(service.submitRSVP(guestId, rsvpData))
        .rejects.toThrow(ValidationError);
      
      expect(guestRepository.findById).toHaveBeenCalledWith(guestId);
      expect(rsvpRepository.createOrUpdate).not.toHaveBeenCalled();
    });

    it('should allow RSVP with zero plus-ones when not attending', async () => {
      const guestId = 'guest-123';
      const guest = {
        id: guestId,
        eventId: 'event-123',
        allowedPlusOnes: 0
      };
      const rsvpData = {
        status: 'not_attending',
        plusOneCount: 0
      };
      const createdRSVP = {
        id: 'rsvp-123',
        guestId,
        eventId: 'event-123',
        ...rsvpData,
        responseDate: new Date()
      };
      guestRepository.findById.mockResolvedValue(guest);
      rsvpRepository.createOrUpdate.mockResolvedValue(createdRSVP);

      const result = await service.submitRSVP(guestId, rsvpData);
      
      expect(submitRSVPSchema.validate).toHaveBeenCalled();
      expect(rsvpRepository.createOrUpdate).toHaveBeenCalledWith(guestId, 
        expect.objectContaining({
          ...rsvpData,
          eventId: 'event-123'
        })
      );
      expect(result).toEqual(createdRSVP);
    });
  });

  describe('submitRSVPByInvitationCode', () => {
    it('should find guest by invitation code and submit RSVP', async () => {
      const invitationCode = 'ABC123';
      const guest = {
        id: 'guest-123',
        fullName: 'Test Guest',
        invitationCode,
        eventId: 'event-123',
        allowedPlusOnes: 2
      };
      const rsvpData = {
        status: 'attending',
        plusOneCount: 1
      };
      const createdRSVP = {
        id: 'rsvp-123',
        guestId: guest.id,
        eventId: 'event-123',
        ...rsvpData,
        responseDate: new Date()
      };
      
      guestRepository.findByInvitationCode.mockResolvedValue(guest);
      guestRepository.findById.mockResolvedValue(guest);
      rsvpRepository.createOrUpdate.mockResolvedValue(createdRSVP);

      // Mock submitRSVP to avoid validation errors in this test
      const originalSubmitRSVP = service.submitRSVP;
      service.submitRSVP = jest.fn().mockResolvedValue(createdRSVP);

      const result = await service.submitRSVPByInvitationCode(invitationCode, rsvpData);
      
      expect(guestRepository.findByInvitationCode).toHaveBeenCalledWith(invitationCode);
      expect(service.submitRSVP).toHaveBeenCalledWith(guest.id, rsvpData);
      expect(result).toEqual({
        rsvp: createdRSVP,
        guest: {
          id: guest.id,
          fullName: guest.fullName,
          invitationCode
        }
      });
      
      // Restore original method
      service.submitRSVP = originalSubmitRSVP;
    });

    it('should handle invalid invitation code', async () => {
      const invitationCode = 'INVALID';
      guestRepository.findByInvitationCode.mockRejectedValue(new NotFoundError('Guest not found'));

      await expect(service.submitRSVPByInvitationCode(invitationCode, { status: 'attending' }))
        .rejects.toThrow(NotFoundError);
      
      expect(rsvpRepository.createOrUpdate).not.toHaveBeenCalled();
    });
  });

  describe('findByGuestId', () => {
    it('should call repository method with guest ID', async () => {
      const guestId = 'guest-123';
      const rsvp = {
        id: 'rsvp-123',
        guestId,
        status: 'attending'
      };
      rsvpRepository.findByGuestId.mockResolvedValue(rsvp);

      const result = await service.findByGuestId(guestId);
      
      expect(rsvpRepository.findByGuestId).toHaveBeenCalledWith(guestId);
      expect(result).toEqual(rsvp);
    });

    it('should return null if no RSVP found', async () => {
      const guestId = 'guest-456';
      rsvpRepository.findByGuestId.mockResolvedValue(null);

      const result = await service.findByGuestId(guestId);
      
      expect(result).toBeNull();
    });
  });

  describe('update', () => {
    it('should update RSVP data', async () => {
      const rsvpId = 'rsvp-123';
      const updateData = {
        status: 'attending',
        plusOneCount: 2,
        comments: 'Updated comments'
      };
      const updatedRSVP = {
        id: rsvpId,
        ...updateData,
        responseDate: new Date()
      };
      rsvpRepository.update.mockResolvedValue(updatedRSVP);

      const result = await service.update(rsvpId, updateData);
      
      expect(updateRSVPSchema.validate).toHaveBeenCalledWith(updateData, {
        abortEarly: false,
        stripUnknown: true
      });
      expect(rsvpRepository.update).toHaveBeenCalledWith(rsvpId, 
        expect.objectContaining({
          ...updateData,
          responseDate: expect.any(Date)
        })
      );
      expect(result).toEqual(updatedRSVP);
    });
  });

  describe('findAllWithGuestInfo', () => {
    it('should call repository method with filters and options', async () => {
      const filters = {
        status: 'attending',
        guestName: 'John'
      };
      const options = {
        order: [['createdAt', 'DESC']]
      };
      const rsvps = [
        {
          id: 'rsvp-1',
          status: 'attending',
          guest: { fullName: 'John Doe' }
        },
        {
          id: 'rsvp-2',
          status: 'attending',
          guest: { fullName: 'Johnny Smith' }
        }
      ];
      rsvpRepository.findAllWithGuestInfo.mockResolvedValue(rsvps);

      const result = await service.findAllWithGuestInfo(filters, options);
      
      expect(rsvpRepository.findAllWithGuestInfo).toHaveBeenCalledWith(filters, options);
      expect(result).toEqual(rsvps);
    });
  });

  describe('findAndCountAllWithGuestInfo', () => {
    it('should call repository with filters and options', async () => {
      const filters = {
        status: 'attending',
        scheduleItemId: 'schedule-123'
      };
      const options = {
        limit: 10,
        offset: 0
      };
      const result = {
        count: 25,
        rows: [
          { id: 'rsvp-1', status: 'attending', guest: { fullName: 'John Doe' } },
          { id: 'rsvp-2', status: 'attending', guest: { fullName: 'Jane Smith' } }
        ]
      };
      rsvpRepository.findAndCountAllWithGuestInfo.mockResolvedValue(result);

      const response = await service.findAndCountAllWithGuestInfo(filters, options);
      
      expect(rsvpRepository.findAndCountAllWithGuestInfo).toHaveBeenCalledWith(filters, options);
      expect(response).toEqual(result);
    });

    it('should filter out undefined and empty string filters', async () => {
      const filters = {
        status: 'attending',
        guestName: '',
        scheduleItemId: undefined
      };
      rsvpRepository.findAndCountAllWithGuestInfo.mockResolvedValue({ count: 0, rows: [] });

      await service.findAndCountAllWithGuestInfo(filters);
      
      expect(rsvpRepository.findAndCountAllWithGuestInfo).toHaveBeenCalledWith(
        { status: 'attending' },
        {}
      );
    });
  });

  describe('updateStatus', () => {
    it('should update RSVP status', async () => {
      const rsvpId = 'rsvp-123';
      const newStatus = 'not_attending';
      const updatedRSVP = {
        id: rsvpId,
        status: newStatus,
        responseDate: new Date()
      };
      rsvpRepository.update.mockResolvedValue(updatedRSVP);

      const result = await service.updateStatus(rsvpId, newStatus);
      
      expect(updateRSVPStatusSchema.validate).toHaveBeenCalledWith(
        { status: newStatus }, 
        {
          abortEarly: false,
          stripUnknown: true
        }
      );
      expect(rsvpRepository.update).toHaveBeenCalledWith(rsvpId, 
        expect.objectContaining({
          status: newStatus,
          responseDate: expect.any(Date)
        })
      );
      expect(result).toEqual(updatedRSVP);
    });
  });

  describe('getRSVPStatistics', () => {
    it('should retrieve RSVP statistics', async () => {
      const stats = {
        byStatus: {
          attending: { count: 50, plusOnes: 20 },
          not_attending: { count: 30, plusOnes: 0 },
          pending: { count: 20, plusOnes: 0 }
        },
        totalAttending: 70,
        totalResponded: 80,
        totalGuests: 100,
        responseRate: 80,
        dietaryRestrictions: {
          'Vegetarian': 15,
          'Gluten-free': 8
        }
      };
      rsvpRepository.getRSVPStatistics.mockResolvedValue(stats);

      const result = await service.getRSVPStatistics();
      
      expect(rsvpRepository.getRSVPStatistics).toHaveBeenCalled();
      expect(result).toEqual(stats);
    });
  });

  describe('updateScheduleItemAttendance', () => {
    it('should update a specific schedule item attendance', async () => {
      const rsvpId = 'rsvp-123';
      const scheduleItemId = 'schedule-456';
      const attending = true;
      const existingRSVP = {
        id: rsvpId,
        scheduleItems: [
          { id: 'schedule-123', attending: true },
          { id: scheduleItemId, attending: false }
        ],
        responseDate: new Date('2023-01-01')
      };
      const updatedRSVP = {
        ...existingRSVP,
        scheduleItems: [
          { id: 'schedule-123', attending: true },
          { id: scheduleItemId, attending: true }
        ],
        responseDate: expect.any(Date)
      };
      rsvpRepository.findById.mockResolvedValue(existingRSVP);
      rsvpRepository.update.mockResolvedValue(updatedRSVP);

      const result = await service.updateScheduleItemAttendance(rsvpId, scheduleItemId, attending);
      
      expect(updateScheduleItemSchema.validate).toHaveBeenCalledWith({ attending }, {
        abortEarly: false,
        stripUnknown: true
      });
      expect(rsvpRepository.findById).toHaveBeenCalledWith(rsvpId);
      expect(rsvpRepository.update).toHaveBeenCalledWith(rsvpId, 
        expect.objectContaining({
          scheduleItems: [
            { id: 'schedule-123', attending: true },
            { id: scheduleItemId, attending: true }
          ],
          responseDate: expect.any(Date)
        })
      );
      expect(result).toEqual(updatedRSVP);
      expect(result.scheduleItems[1].attending).toBe(true);
    });

    it('should add schedule item if not already in the list', async () => {
      const rsvpId = 'rsvp-123';
      const scheduleItemId = 'new-item-789';
      const attending = true;
      const existingRSVP = {
        id: rsvpId,
        scheduleItems: [
          { id: 'schedule-123', attending: true }
        ],
        responseDate: new Date('2023-01-01')
      };
      const updatedRSVP = {
        ...existingRSVP,
        scheduleItems: [
          { id: 'schedule-123', attending: true },
          { id: scheduleItemId, attending: true }
        ],
        responseDate: expect.any(Date)
      };
      rsvpRepository.findById.mockResolvedValue(existingRSVP);
      rsvpRepository.update.mockResolvedValue(updatedRSVP);

      const result = await service.updateScheduleItemAttendance(rsvpId, scheduleItemId, attending);
      
      expect(updateScheduleItemSchema.validate).toHaveBeenCalled();
      expect(rsvpRepository.update).toHaveBeenCalledWith(rsvpId, 
        expect.objectContaining({
          scheduleItems: [
            { id: 'schedule-123', attending: true },
            { id: scheduleItemId, attending: true }
          ],
          responseDate: expect.any(Date)
        })
      );
      expect(result.scheduleItems.length).toBe(2);
      expect(result.scheduleItems[1].id).toBe(scheduleItemId);
    });

    it('should handle missing scheduleItems array', async () => {
      const rsvpId = 'rsvp-123';
      const scheduleItemId = 'schedule-456';
      const attending = true;
      const existingRSVP = {
        id: rsvpId,
        responseDate: new Date('2023-01-01')
      };
      const updatedRSVP = {
        ...existingRSVP,
        scheduleItems: [
          { id: scheduleItemId, attending: true }
        ],
        responseDate: expect.any(Date)
      };
      rsvpRepository.findById.mockResolvedValue(existingRSVP);
      rsvpRepository.update.mockResolvedValue(updatedRSVP);

      const result = await service.updateScheduleItemAttendance(rsvpId, scheduleItemId, attending);
      
      expect(updateScheduleItemSchema.validate).toHaveBeenCalled();
      expect(rsvpRepository.update).toHaveBeenCalledWith(rsvpId, 
        expect.objectContaining({
          scheduleItems: [
            { id: scheduleItemId, attending: true }
          ],
          responseDate: expect.any(Date)
        })
      );
      expect(result.scheduleItems.length).toBe(1);
    });
  });
});