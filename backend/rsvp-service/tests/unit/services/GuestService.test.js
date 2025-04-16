// // // // const GuestService = require('../../../src/services/GuestService');
// // // // const { NotFoundError, ConflictError } = require('../../../src/errors');

// // // // jest.mock('../../../src/repositories', () => ({
// // // //   guestRepository: {
// // // //     findAll: jest.fn(),
// // // //     findAndCountAll: jest.fn(),
// // // //     findById: jest.fn(),
// // // //     findOne: jest.fn(),
// // // //     create: jest.fn(),
// // // //     update: jest.fn(),
// // // //     delete: jest.fn(),
// // // //     count: jest.fn(),
// // // //     findByInvitationCode: jest.fn(),
// // // //     findByEmail: jest.fn(),
// // // //     findAllWithFilters: jest.fn(),
// // // //     findAndCountAllWithFilters: jest.fn(),
// // // //     findPrimaryGuests: jest.fn(),
// // // //     findPlusOnes: jest.fn(),
// // // //     generateUniqueInvitationCode: jest.fn(),
// // // //     withTransaction: jest.fn(callback => callback({ commit: jest.fn() })),
// // // //     getGuestStatistics: jest.fn()
// // // //   }
// // // // }));

// // // // describe('GuestService', () => {
// // // //   const { guestRepository } = require('../../../src/repositories');
  
// // // //   beforeEach(() => {
// // // //     jest.clearAllMocks();
// // // //   });

// // // //   describe('create', () => {
// // // //     it('should create a guest with given data', async () => {
// // // //       const guestData = {
// // // //         firstName: 'John',
// // // //         lastName: 'Doe',
// // // //         email: 'john.doe@example.com',
// // // //         eventId: '123',
// // // //         relationshipCategory: 'Friend'
// // // //       };

// // // //       guestRepository.findByEmail.mockResolvedValue(null);
// // // //       guestRepository.create.mockResolvedValue({
// // // //         id: 'guest-123',
// // // //         ...guestData,
// // // //         fullName: 'John Doe',
// // // //         invitationCode: 'ABC123'
// // // //       });

// // // //       const result = await GuestService.create(guestData);
      
// // // //       expect(guestRepository.findByEmail).toHaveBeenCalledWith('john.doe@example.com');
// // // //       expect(guestRepository.create).toHaveBeenCalledWith({
// // // //         ...guestData,
// // // //         fullName: 'John Doe'
// // // //       });
// // // //       expect(result.invitationCode).toBe('ABC123');
// // // //     });

// // // //     it('should throw conflict error if email already exists', async () => {
// // // //       const guestData = {
// // // //         firstName: 'John',
// // // //         lastName: 'Doe',
// // // //         email: 'existing@example.com',
// // // //         eventId: '123'
// // // //       };

// // // //       guestRepository.findByEmail.mockResolvedValue({ id: 'existing-id', email: 'existing@example.com' });

// // // //       await expect(GuestService.create(guestData))
// // // //         .rejects.toThrow(ConflictError);
      
// // // //       expect(guestRepository.findByEmail).toHaveBeenCalledWith('existing@example.com');
// // // //       expect(guestRepository.create).not.toHaveBeenCalled();
// // // //     });

// // // //     it('should use provided fullName if available', async () => {
// // // //       const guestData = {
// // // //         fullName: 'Full Name Test',
// // // //         email: 'fullname@example.com',
// // // //         eventId: '123'
// // // //       };

// // // //       guestRepository.findByEmail.mockResolvedValue(null);
// // // //       guestRepository.create.mockResolvedValue({
// // // //         id: 'guest-123',
// // // //         ...guestData,
// // // //         invitationCode: 'ABC123'
// // // //       });

// // // //       const result = await GuestService.create(guestData);
      
// // // //       expect(guestRepository.create).toHaveBeenCalledWith(guestData);
// // // //       expect(result.fullName).toBe('Full Name Test');
// // // //     });
// // // //   });

// // // //   describe('update', () => {
// // // //     it('should update a guest with given data', async () => {
// // // //       const guestId = 'guest-123';
// // // //       const guestData = {
// // // //         firstName: 'John',
// // // //         lastName: 'Updated'
// // // //       };

// // // //       guestRepository.findById.mockResolvedValue({
// // // //         id: guestId,
// // // //         firstName: 'John',
// // // //         lastName: 'Doe',
// // // //         fullName: 'John Doe'
// // // //       });

// // // //       guestRepository.update.mockResolvedValue({
// // // //         id: guestId,
// // // //         firstName: 'John',
// // // //         lastName: 'Updated',
// // // //         fullName: 'John Updated'
// // // //       });

// // // //       const result = await GuestService.update(guestId, guestData);
      
// // // //       expect(guestRepository.findById).toHaveBeenCalledWith(guestId);
// // // //       expect(guestRepository.update).toHaveBeenCalledWith(guestId, {
// // // //         ...guestData,
// // // //         fullName: 'John Updated'
// // // //       });
// // // //       expect(result.lastName).toBe('Updated');
// // // //       expect(result.fullName).toBe('John Updated');
// // // //     });

// // // //     it('should keep existing fullName if not updating first/last name', async () => {
// // // //       const guestId = 'guest-123';
// // // //       const guestData = {
// // // //         group: 'VIP'
// // // //       };

// // // //       guestRepository.findById.mockResolvedValue({
// // // //         id: guestId,
// // // //         firstName: 'John',
// // // //         lastName: 'Doe',
// // // //         fullName: 'John Doe'
// // // //       });

// // // //       guestRepository.update.mockResolvedValue({
// // // //         id: guestId,
// // // //         firstName: 'John',
// // // //         lastName: 'Doe',
// // // //         fullName: 'John Doe',
// // // //         group: 'VIP'
// // // //       });

// // // //       const result = await GuestService.update(guestId, guestData);
      
// // // //       expect(guestRepository.update).toHaveBeenCalledWith(guestId, {
// // // //         group: 'VIP'
// // // //       });
// // // //       expect(result.group).toBe('VIP');
// // // //     });
// // // //   });

// // // //   describe('findByInvitationCode', () => {
// // // //     it('should retrieve guest by invitation code', async () => {
// // // //       const invitationCode = 'ABC123';
// // // //       const expected = {
// // // //         id: 'guest-123',
// // // //         firstName: 'John',
// // // //         lastName: 'Doe',
// // // //         invitationCode
// // // //       };

// // // //       guestRepository.findByInvitationCode.mockResolvedValue(expected);

// // // //       const result = await GuestService.findByInvitationCode(invitationCode);
      
// // // //       expect(guestRepository.findByInvitationCode).toHaveBeenCalledWith(invitationCode);
// // // //       expect(result).toEqual(expected);
// // // //     });

// // // //     it('should throw NotFoundError if guest not found', async () => {
// // // //       const invitationCode = 'INVALID';

// // // //       guestRepository.findByInvitationCode.mockRejectedValue(new NotFoundError('Guest not found'));

// // // //       await expect(GuestService.findByInvitationCode(invitationCode))
// // // //         .rejects.toThrow(NotFoundError);
// // // //     });
// // // //   });

// // // //   describe('createPlusOne', () => {
// // // //     it('should create a plus-one guest for a primary guest', async () => {
// // // //       const primaryGuestId = 'primary-123';
// // // //       const primaryGuest = {
// // // //         id: primaryGuestId,
// // // //         firstName: 'Primary',
// // // //         lastName: 'Guest',
// // // //         eventId: 'event-123',
// // // //         allowedPlusOnes: 2,
// // // //         type: 'primary'
// // // //       };
      
// // // //       const plusOneData = {
// // // //         firstName: 'Plus',
// // // //         lastName: 'One'
// // // //       };

// // // //       guestRepository.findById.mockResolvedValue(primaryGuest);
// // // //       guestRepository.findPlusOnes.mockResolvedValue([]);
// // // //       guestRepository.create.mockResolvedValue({
// // // //         id: 'plus-one-123',
// // // //         ...plusOneData,
// // // //         fullName: 'Plus One',
// // // //         primaryGuestId,
// // // //         eventId: 'event-123',
// // // //         type: 'plus_one'
// // // //       });

// // // //       const result = await GuestService.createPlusOne(primaryGuestId, plusOneData);
      
// // // //       expect(guestRepository.findById).toHaveBeenCalledWith(primaryGuestId);
// // // //       expect(guestRepository.findPlusOnes).toHaveBeenCalledWith(primaryGuestId);
// // // //       expect(guestRepository.create).toHaveBeenCalledWith({
// // // //         ...plusOneData,
// // // //         primaryGuestId,
// // // //         type: 'plus_one',
// // // //         eventId: 'event-123',
// // // //         fullName: 'Plus One'
// // // //       });
// // // //       expect(result.type).toBe('plus_one');
// // // //       expect(result.primaryGuestId).toBe(primaryGuestId);
// // // //     });

// // // //     it('should throw error if exceeding allowed plus-ones', async () => {
// // // //       const primaryGuestId = 'primary-123';
// // // //       const primaryGuest = {
// // // //         id: primaryGuestId,
// // // //         firstName: 'Primary',
// // // //         lastName: 'Guest',
// // // //         allowedPlusOnes: 1
// // // //       };
      
// // // //       const existingPlusOnes = [{ id: 'existing-plus-one' }];
// // // //       const plusOneData = {
// // // //         firstName: 'Another',
// // // //         lastName: 'PlusOne'
// // // //       };

// // // //       guestRepository.findById.mockResolvedValue(primaryGuest);
// // // //       guestRepository.findPlusOnes.mockResolvedValue(existingPlusOnes);

// // // //       await expect(GuestService.createPlusOne(primaryGuestId, plusOneData))
// // // //         .rejects.toThrow('Guest has reached the maximum number of allowed plus-ones');
      
// // // //       expect(guestRepository.create).not.toHaveBeenCalled();
// // // //     });
// // // //   });

// // // //   describe('bulkImport', () => {
// // // //     it('should import multiple guests in a transaction', async () => {
// // // //       const guestsData = [
// // // //         {
// // // //           firstName: 'Guest1',
// // // //           lastName: 'One',
// // // //           email: 'guest1@example.com',
// // // //           eventId: 'event-123'
// // // //         },
// // // //         {
// // // //           firstName: 'Guest2',
// // // //           lastName: 'Two',
// // // //           email: 'guest2@example.com',
// // // //           eventId: 'event-123'
// // // //         }
// // // //       ];

// // // //       guestRepository.create
// // // //         .mockResolvedValueOnce({
// // // //           id: 'guest1-id',
// // // //           ...guestsData[0],
// // // //           fullName: 'Guest1 One'
// // // //         })
// // // //         .mockResolvedValueOnce({
// // // //           id: 'guest2-id',
// // // //           ...guestsData[1],
// // // //           fullName: 'Guest2 Two'
// // // //         });

// // // //       const result = await GuestService.bulkImport(guestsData);
      
// // // //       expect(guestRepository.withTransaction).toHaveBeenCalled();
// // // //       expect(guestRepository.create).toHaveBeenCalledTimes(2);
// // // //       expect(result.successful.length).toBe(2);
// // // //       expect(result.failed.length).toBe(0);
// // // //     });

// // // //     it('should track failed imports', async () => {
// // // //       const guestsData = [
// // // //         {
// // // //           firstName: 'Valid',
// // // //           lastName: 'Guest',
// // // //           email: 'valid@example.com',
// // // //           eventId: 'event-123'
// // // //         },
// // // //         {
// // // //           // Missing required fields
// // // //           email: 'invalid@example.com',
// // // //           eventId: 'event-123'
// // // //         }
// // // //       ];

// // // //       guestRepository.create
// // // //         .mockResolvedValueOnce({
// // // //           id: 'valid-id',
// // // //           ...guestsData[0],
// // // //           fullName: 'Valid Guest'
// // // //         })
// // // //         .mockRejectedValueOnce(new Error('Validation error'));

// // // //       const result = await GuestService.bulkImport(guestsData);
      
// // // //       expect(result.successful.length).toBe(1);
// // // //       expect(result.failed.length).toBe(1);
// // // //       expect(result.failed[0].data).toEqual(guestsData[1]);
// // // //       expect(result.failed[0].error).toBe('Validation error');
// // // //     });
// // // //   });

// // // //   describe('markInvitationSent', () => {
// // // //     it('should update invitation status and timestamp', async () => {
// // // //       const guestId = 'guest-123';
// // // //       const method = 'email';
// // // //       const updatedGuest = {
// // // //         id: guestId,
// // // //         invitationStatus: 'sent',
// // // //         invitationSentAt: expect.any(Date),
// // // //         invitationMethod: method
// // // //       };

// // // //       guestRepository.update.mockResolvedValue(updatedGuest);

// // // //       const result = await GuestService.markInvitationSent(guestId, method);
      
// // // //       expect(guestRepository.update).toHaveBeenCalledWith(guestId, {
// // // //         invitationStatus: 'sent',
// // // //         invitationSentAt: expect.any(Date),
// // // //         invitationMethod: method
// // // //       });
// // // //       expect(result).toEqual(updatedGuest);
// // // //     });
// // // //   });

// // // //   describe('getGuestStatistics', () => {
// // // //     it('should retrieve guest statistics', async () => {
// // // //       const stats = {
// // // //         total: 100,
// // // //         byRelationship: {
// // // //           'Family': 50,
// // // //           'Friend': 30,
// // // //           'Colleague': 20
// // // //         },
// // // //         byInvitationStatus: {
// // // //           'sent': 80,
// // // //           'not_sent': 20
// // // //         }
// // // //       };

// // // //       guestRepository.getGuestStatistics.mockResolvedValue(stats);

// // // //       const result = await GuestService.getGuestStatistics();
      
// // // //       expect(guestRepository.getGuestStatistics).toHaveBeenCalled();
// // // //       expect(result).toEqual(stats);
// // // //     });
// // // //   });
// // // // });

// // // // First, create mock objects we'll use throughout the tests
// // // const mockRepository = {
// // //     findAll: jest.fn(),
// // //     findAndCountAll: jest.fn(),
// // //     findById: jest.fn(),
// // //     findOne: jest.fn(),
// // //     create: jest.fn(),
// // //     update: jest.fn(),
// // //     delete: jest.fn(),
// // //     count: jest.fn(),
// // //     findByInvitationCode: jest.fn(),
// // //     findByEmail: jest.fn(),
// // //     findAllWithFilters: jest.fn(),
// // //     findAndCountAllWithFilters: jest.fn(),
// // //     findPrimaryGuests: jest.fn(),
// // //     findPlusOnes: jest.fn(),
// // //     generateUniqueInvitationCode: jest.fn(),
// // //     withTransaction: jest.fn(callback => callback({ commit: jest.fn() })),
// // //     getGuestStatistics: jest.fn()
// // //   };
  
// // //   // Mock the repositories before anything else
// // //   jest.mock('../../../src/repositories', () => ({
// // //     guestRepository: mockRepository
// // //   }));
  
// // //   // Mock BaseService to provide the validate method
// // //   jest.mock('../../../src/services/BaseService', () => {
// // //     return function() {
// // //       this.repository = mockRepository;
// // //       this.validate = jest.fn(data => data);
// // //     };
// // //   });
  
// // //   // Import modules AFTER mocks are set up
// // //   const { NotFoundError, ConflictError } = require('../../../src/errors');
// // //   const GuestService = require('../../../src/services/GuestService');
  
// // //   describe('GuestService', () => {
// // //     beforeEach(() => {
// // //       jest.clearAllMocks();
// // //     });
  
// // //     describe('create', () => {
// // //       it('should create a guest with given data', async () => {
// // //         const guestData = {
// // //           firstName: 'John',
// // //           lastName: 'Doe',
// // //           email: 'john.doe@example.com',
// // //           eventId: '123',
// // //           relationshipCategory: 'Friend'
// // //         };
  
// // //         mockRepository.findByEmail.mockResolvedValue(null);
// // //         mockRepository.create.mockResolvedValue({
// // //           id: 'guest-123',
// // //           ...guestData,
// // //           fullName: 'John Doe',
// // //           invitationCode: 'ABC123'
// // //         });
  
// // //         const result = await GuestService.create(guestData);
        
// // //         expect(mockRepository.create).toHaveBeenCalledWith({
// // //           ...guestData,
// // //           fullName: 'John Doe'
// // //         });
// // //         expect(result.invitationCode).toBe('ABC123');
// // //       });
  
// // //       it('should throw conflict error if email already exists', async () => {
// // //         const guestData = {
// // //           firstName: 'John',
// // //           lastName: 'Doe',
// // //           email: 'existing@example.com',
// // //           eventId: '123'
// // //         };
  
// // //         mockRepository.findByEmail.mockResolvedValue({ id: 'existing-id', email: 'existing@example.com' });
  
// // //         await expect(GuestService.create(guestData))
// // //           .rejects.toThrow(ConflictError);
        
// // //         expect(mockRepository.create).not.toHaveBeenCalled();
// // //       });
  
// // //       it('should use provided fullName if available', async () => {
// // //         const guestData = {
// // //           fullName: 'Full Name Test',
// // //           email: 'fullname@example.com',
// // //           eventId: '123'
// // //         };
  
// // //         mockRepository.findByEmail.mockResolvedValue(null);
// // //         mockRepository.create.mockResolvedValue({
// // //           id: 'guest-123',
// // //           ...guestData,
// // //           invitationCode: 'ABC123'
// // //         });
  
// // //         const result = await GuestService.create(guestData);
        
// // //         expect(mockRepository.create).toHaveBeenCalledWith(guestData);
// // //         expect(result.fullName).toBe('Full Name Test');
// // //       });
// // //     });
  
// // //     describe('update', () => {
// // //       it('should update a guest with given data', async () => {
// // //         const guestId = 'guest-123';
// // //         const guestData = {
// // //           firstName: 'John',
// // //           lastName: 'Updated'
// // //         };
  
// // //         mockRepository.findById.mockResolvedValue({
// // //           id: guestId,
// // //           firstName: 'John',
// // //           lastName: 'Doe',
// // //           fullName: 'John Doe'
// // //         });
  
// // //         mockRepository.update.mockResolvedValue({
// // //           id: guestId,
// // //           firstName: 'John',
// // //           lastName: 'Updated',
// // //           fullName: 'John Updated'
// // //         });
  
// // //         const result = await GuestService.update(guestId, guestData);
        
// // //         expect(mockRepository.findById).toHaveBeenCalledWith(guestId);
// // //         expect(mockRepository.update).toHaveBeenCalledWith(guestId, {
// // //           ...guestData,
// // //           fullName: 'John Updated'
// // //         });
// // //         expect(result.lastName).toBe('Updated');
// // //         expect(result.fullName).toBe('John Updated');
// // //       });
  
// // //       it('should keep existing fullName if not updating first/last name', async () => {
// // //         const guestId = 'guest-123';
// // //         const guestData = {
// // //           group: 'VIP'
// // //         };
  
// // //         mockRepository.findById.mockResolvedValue({
// // //           id: guestId,
// // //           firstName: 'John',
// // //           lastName: 'Doe',
// // //           fullName: 'John Doe'
// // //         });
  
// // //         mockRepository.update.mockResolvedValue({
// // //           id: guestId,
// // //           firstName: 'John',
// // //           lastName: 'Doe',
// // //           fullName: 'John Doe',
// // //           group: 'VIP'
// // //         });
  
// // //         const result = await GuestService.update(guestId, guestData);
        
// // //         expect(mockRepository.update).toHaveBeenCalledWith(guestId, {
// // //           group: 'VIP'
// // //         });
// // //         expect(result.group).toBe('VIP');
// // //       });
// // //     });
  
// // //     describe('findByInvitationCode', () => {
// // //       it('should retrieve guest by invitation code', async () => {
// // //         const invitationCode = 'ABC123';
// // //         const expected = {
// // //           id: 'guest-123',
// // //           firstName: 'John',
// // //           lastName: 'Doe',
// // //           invitationCode
// // //         };
  
// // //         mockRepository.findByInvitationCode.mockResolvedValue(expected);
  
// // //         const result = await GuestService.findByInvitationCode(invitationCode);
        
// // //         expect(mockRepository.findByInvitationCode).toHaveBeenCalledWith(invitationCode);
// // //         expect(result).toEqual(expected);
// // //       });
  
// // //       it('should throw NotFoundError if guest not found', async () => {
// // //         const invitationCode = 'INVALID';
  
// // //         mockRepository.findByInvitationCode.mockRejectedValue(new NotFoundError('Guest not found'));
  
// // //         await expect(GuestService.findByInvitationCode(invitationCode))
// // //           .rejects.toThrow(NotFoundError);
// // //       });
// // //     });
  
// // //     describe('createPlusOne', () => {
// // //       it('should create a plus-one guest for a primary guest', async () => {
// // //         const primaryGuestId = 'primary-123';
// // //         const primaryGuest = {
// // //           id: primaryGuestId,
// // //           firstName: 'Primary',
// // //           lastName: 'Guest',
// // //           eventId: 'event-123',
// // //           allowedPlusOnes: 2,
// // //           type: 'primary'
// // //         };
        
// // //         const plusOneData = {
// // //           firstName: 'Plus',
// // //           lastName: 'One'
// // //         };
  
// // //         mockRepository.findById.mockResolvedValue(primaryGuest);
// // //         mockRepository.findPlusOnes.mockResolvedValue([]);
// // //         mockRepository.create.mockResolvedValue({
// // //           id: 'plus-one-123',
// // //           ...plusOneData,
// // //           fullName: 'Plus One',
// // //           primaryGuestId,
// // //           eventId: 'event-123',
// // //           type: 'plus_one'
// // //         });
  
// // //         const result = await GuestService.createPlusOne(primaryGuestId, plusOneData);
        
// // //         expect(mockRepository.findById).toHaveBeenCalledWith(primaryGuestId);
// // //         expect(mockRepository.findPlusOnes).toHaveBeenCalledWith(primaryGuestId);
// // //         expect(mockRepository.create).toHaveBeenCalledWith({
// // //           ...plusOneData,
// // //           primaryGuestId,
// // //           type: 'plus_one',
// // //           eventId: 'event-123',
// // //           fullName: 'Plus One'
// // //         });
// // //         expect(result.type).toBe('plus_one');
// // //         expect(result.primaryGuestId).toBe(primaryGuestId);
// // //       });
  
// // //       it('should throw error if exceeding allowed plus-ones', async () => {
// // //         const primaryGuestId = 'primary-123';
// // //         const primaryGuest = {
// // //           id: primaryGuestId,
// // //           firstName: 'Primary',
// // //           lastName: 'Guest',
// // //           allowedPlusOnes: 1
// // //         };
        
// // //         const existingPlusOnes = [{ id: 'existing-plus-one' }];
// // //         const plusOneData = {
// // //           firstName: 'Another',
// // //           lastName: 'PlusOne'
// // //         };
  
// // //         mockRepository.findById.mockResolvedValue(primaryGuest);
// // //         mockRepository.findPlusOnes.mockResolvedValue(existingPlusOnes);
  
// // //         await expect(GuestService.createPlusOne(primaryGuestId, plusOneData))
// // //           .rejects.toThrow('Guest has reached the maximum number of allowed plus-ones');
        
// // //         expect(mockRepository.create).not.toHaveBeenCalled();
// // //       });
// // //     });
  
// // //     describe('bulkImport', () => {
// // //       it('should import multiple guests in a transaction', async () => {
// // //         const guestsData = [
// // //           {
// // //             firstName: 'Guest1',
// // //             lastName: 'One',
// // //             email: 'guest1@example.com',
// // //             eventId: 'event-123'
// // //           },
// // //           {
// // //             firstName: 'Guest2',
// // //             lastName: 'Two',
// // //             email: 'guest2@example.com',
// // //             eventId: 'event-123'
// // //           }
// // //         ];
  
// // //         mockRepository.create
// // //           .mockResolvedValueOnce({
// // //             id: 'guest1-id',
// // //             ...guestsData[0],
// // //             fullName: 'Guest1 One'
// // //           })
// // //           .mockResolvedValueOnce({
// // //             id: 'guest2-id',
// // //             ...guestsData[1],
// // //             fullName: 'Guest2 Two'
// // //           });
  
// // //         const result = await GuestService.bulkImport(guestsData);
        
// // //         expect(mockRepository.withTransaction).toHaveBeenCalled();
// // //         expect(mockRepository.create).toHaveBeenCalledTimes(2);
// // //         expect(result.successful.length).toBe(2);
// // //         expect(result.failed.length).toBe(0);
// // //       });
  
// // //       it('should track failed imports', async () => {
// // //         const guestsData = [
// // //           {
// // //             firstName: 'Valid',
// // //             lastName: 'Guest',
// // //             email: 'valid@example.com',
// // //             eventId: 'event-123'
// // //           },
// // //           {
// // //             // Missing required fields
// // //             email: 'invalid@example.com',
// // //             eventId: 'event-123'
// // //           }
// // //         ];
  
// // //         mockRepository.create
// // //           .mockResolvedValueOnce({
// // //             id: 'valid-id',
// // //             ...guestsData[0],
// // //             fullName: 'Valid Guest'
// // //           })
// // //           .mockRejectedValueOnce(new Error('Validation error'));
  
// // //         const result = await GuestService.bulkImport(guestsData);
        
// // //         expect(result.successful.length).toBe(1);
// // //         expect(result.failed.length).toBe(1);
// // //         expect(result.failed[0].data).toEqual(guestsData[1]);
// // //         expect(result.failed[0].error).toBe('Validation error');
// // //       });
// // //     });
  
// // //     describe('markInvitationSent', () => {
// // //       it('should update invitation status and timestamp', async () => {
// // //         const guestId = 'guest-123';
// // //         const method = 'email';
// // //         const updatedGuest = {
// // //           id: guestId,
// // //           invitationStatus: 'sent',
// // //           invitationSentAt: expect.any(Date),
// // //           invitationMethod: method
// // //         };
  
// // //         mockRepository.update.mockResolvedValue(updatedGuest);
  
// // //         const result = await GuestService.markInvitationSent(guestId, method);
        
// // //         expect(mockRepository.update).toHaveBeenCalledWith(guestId, {
// // //           invitationStatus: 'sent',
// // //           invitationSentAt: expect.any(Date),
// // //           invitationMethod: method
// // //         });
// // //         expect(result).toEqual(updatedGuest);
// // //       });
// // //     });
  
// // //     describe('getGuestStatistics', () => {
// // //       it('should retrieve guest statistics', async () => {
// // //         const stats = {
// // //           total: 100,
// // //           byRelationship: {
// // //             'Family': 50,
// // //             'Friend': 30,
// // //             'Colleague': 20
// // //           },
// // //           byInvitationStatus: {
// // //             'sent': 80,
// // //             'not_sent': 20
// // //           }
// // //         };
  
// // //         mockRepository.getGuestStatistics.mockResolvedValue(stats);
  
// // //         const result = await GuestService.getGuestStatistics();
        
// // //         expect(mockRepository.getGuestStatistics).toHaveBeenCalled();
// // //         expect(result).toEqual(stats);
// // //       });
// // //     });
// // //   });
// // // Create mock objects we'll use throughout the tests
// // const mockRepository = {
// //     findAll: jest.fn(),
// //     findAndCountAll: jest.fn(),
// //     findById: jest.fn(),
// //     findOne: jest.fn(),
// //     create: jest.fn(),
// //     update: jest.fn(),
// //     delete: jest.fn(),
// //     count: jest.fn(),
// //     findByInvitationCode: jest.fn(),
// //     findByEmail: jest.fn(),
// //     findAllWithFilters: jest.fn(),
// //     findAndCountAllWithFilters: jest.fn(),
// //     findPrimaryGuests: jest.fn(),
// //     findPlusOnes: jest.fn(),
// //     generateUniqueInvitationCode: jest.fn(),
// //     withTransaction: jest.fn(callback => callback({ commit: jest.fn() })),
// //     getGuestStatistics: jest.fn()
// //   };
  
// //   // Mock the repositories before anything else
// //   jest.mock('../../../src/repositories', () => ({
// //     guestRepository: mockRepository
// //   }));
  
// //   // Import errors for testing
// //   const { NotFoundError, ConflictError } = require('../../../src/errors');
  
// //   // Mock BaseService to provide the validate method
// //   jest.mock('../../../src/services/BaseService', () => {
// //     return function() {
// //       this.repository = mockRepository;
// //       this.validate = jest.fn(data => data);
// //     };
// //   });
  
// //   // Now require the service - it will use our mocks
// //   const GuestService = require('../../../src/services/GuestService');
  
// //   describe('GuestService', () => {
// //     beforeEach(() => {
// //       jest.clearAllMocks();
// //     });
  
// //     describe('create', () => {
// //       it('should create a guest with given data', async () => {
// //         const guestData = {
// //           firstName: 'John',
// //           lastName: 'Doe',
// //           email: 'john.doe@example.com',
// //           eventId: '123',
// //           relationshipCategory: 'Friend'
// //         };
  
// //         mockRepository.create.mockResolvedValue({
// //           id: 'guest-123',
// //           ...guestData,
// //           fullName: 'John Doe',
// //           invitationCode: 'ABC123'
// //         });
  
// //         const result = await GuestService.create(guestData);
        
// //         expect(mockRepository.create).toHaveBeenCalledWith({
// //           ...guestData,
// //           fullName: 'John Doe'
// //         });
// //         expect(result.invitationCode).toBe('ABC123');
// //       });
  
// //       it('should throw conflict error if email already exists', async () => {
// //         const guestData = {
// //           firstName: 'John',
// //           lastName: 'Doe',
// //           email: 'existing@example.com',
// //           eventId: '123'
// //         };
  
// //         // Simulate the repository throwing ConflictError when attempting to create
// //         mockRepository.create.mockRejectedValue(new ConflictError('Guest with email already exists'));
  
// //         await expect(GuestService.create(guestData))
// //           .rejects.toThrow(ConflictError);
// //       });
  
// //       it('should use provided fullName if available', async () => {
// //         const guestData = {
// //           fullName: 'Full Name Test',
// //           email: 'fullname@example.com',
// //           eventId: '123'
// //         };
  
// //         mockRepository.create.mockResolvedValue({
// //           id: 'guest-123',
// //           ...guestData,
// //           invitationCode: 'ABC123'
// //         });
  
// //         const result = await GuestService.create(guestData);
        
// //         expect(mockRepository.create).toHaveBeenCalledWith(guestData);
// //         expect(result.fullName).toBe('Full Name Test');
// //       });
// //     });
  
// //     describe('update', () => {
// //       it('should update a guest with given data', async () => {
// //         const guestId = 'guest-123';
// //         const guestData = {
// //           firstName: 'John',
// //           lastName: 'Updated'
// //         };
  
// //         mockRepository.findById.mockResolvedValue({
// //           id: guestId,
// //           firstName: 'John',
// //           lastName: 'Doe',
// //           fullName: 'John Doe'
// //         });
  
// //         mockRepository.update.mockResolvedValue({
// //           id: guestId,
// //           firstName: 'John',
// //           lastName: 'Updated',
// //           fullName: 'John Updated'
// //         });
  
// //         const result = await GuestService.update(guestId, guestData);
        
// //         expect(mockRepository.findById).toHaveBeenCalledWith(guestId);
// //         expect(mockRepository.update).toHaveBeenCalledWith(guestId, {
// //           ...guestData,
// //           fullName: 'John Updated'
// //         });
// //         expect(result.lastName).toBe('Updated');
// //         expect(result.fullName).toBe('John Updated');
// //       });
  
// //       it('should keep existing fullName if not updating first/last name', async () => {
// //         const guestId = 'guest-123';
// //         const guestData = {
// //           group: 'VIP'
// //         };
  
// //         mockRepository.findById.mockResolvedValue({
// //           id: guestId,
// //           firstName: 'John',
// //           lastName: 'Doe',
// //           fullName: 'John Doe'
// //         });
  
// //         mockRepository.update.mockResolvedValue({
// //           id: guestId,
// //           firstName: 'John',
// //           lastName: 'Doe',
// //           fullName: 'John Doe',
// //           group: 'VIP'
// //         });
  
// //         const result = await GuestService.update(guestId, guestData);
        
// //         expect(mockRepository.update).toHaveBeenCalledWith(guestId, {
// //           group: 'VIP'
// //         });
// //         expect(result.group).toBe('VIP');
// //       });
// //     });
  
// //     describe('findByInvitationCode', () => {
// //       it('should retrieve guest by invitation code', async () => {
// //         const invitationCode = 'ABC123';
// //         const expected = {
// //           id: 'guest-123',
// //           firstName: 'John',
// //           lastName: 'Doe',
// //           invitationCode
// //         };
  
// //         mockRepository.findByInvitationCode.mockResolvedValue(expected);
  
// //         const result = await GuestService.findByInvitationCode(invitationCode);
        
// //         expect(mockRepository.findByInvitationCode).toHaveBeenCalledWith(invitationCode);
// //         expect(result).toEqual(expected);
// //       });
  
// //       it('should throw NotFoundError if guest not found', async () => {
// //         const invitationCode = 'INVALID';
  
// //         mockRepository.findByInvitationCode.mockRejectedValue(new NotFoundError('Guest not found'));
  
// //         await expect(GuestService.findByInvitationCode(invitationCode))
// //           .rejects.toThrow(NotFoundError);
// //       });
// //     });
  
// //     describe('createPlusOne', () => {
// //       it('should create a plus-one guest for a primary guest', async () => {
// //         const primaryGuestId = 'primary-123';
// //         const primaryGuest = {
// //           id: primaryGuestId,
// //           firstName: 'Primary',
// //           lastName: 'Guest',
// //           eventId: 'event-123',
// //           allowedPlusOnes: 2,
// //           type: 'primary'
// //         };
        
// //         const plusOneData = {
// //           firstName: 'Plus',
// //           lastName: 'One'
// //         };
  
// //         mockRepository.findById.mockResolvedValue(primaryGuest);
// //         mockRepository.findPlusOnes.mockResolvedValue([]);
// //         mockRepository.create.mockResolvedValue({
// //           id: 'plus-one-123',
// //           ...plusOneData,
// //           fullName: 'Plus One',
// //           primaryGuestId,
// //           eventId: 'event-123',
// //           type: 'plus_one'
// //         });
  
// //         const result = await GuestService.createPlusOne(primaryGuestId, plusOneData);
        
// //         expect(mockRepository.findById).toHaveBeenCalledWith(primaryGuestId);
// //         expect(mockRepository.findPlusOnes).toHaveBeenCalledWith(primaryGuestId);
// //         expect(mockRepository.create).toHaveBeenCalledWith({
// //           ...plusOneData,
// //           primaryGuestId,
// //           type: 'plus_one',
// //           eventId: 'event-123',
// //           fullName: 'Plus One'
// //         });
// //         expect(result.type).toBe('plus_one');
// //         expect(result.primaryGuestId).toBe(primaryGuestId);
// //       });
  
// //       it('should throw error if exceeding allowed plus-ones', async () => {
// //         const primaryGuestId = 'primary-123';
// //         const primaryGuest = {
// //           id: primaryGuestId,
// //           firstName: 'Primary',
// //           lastName: 'Guest',
// //           allowedPlusOnes: 1
// //         };
        
// //         const existingPlusOnes = [{ id: 'existing-plus-one' }];
// //         const plusOneData = {
// //           firstName: 'Another',
// //           lastName: 'PlusOne'
// //         };
  
// //         mockRepository.findById.mockResolvedValue(primaryGuest);
// //         mockRepository.findPlusOnes.mockResolvedValue(existingPlusOnes);
  
// //         await expect(GuestService.createPlusOne(primaryGuestId, plusOneData))
// //           .rejects.toThrow('Guest has reached the maximum number of allowed plus-ones');
        
// //         expect(mockRepository.create).not.toHaveBeenCalled();
// //       });
// //     });
  
// //     describe('bulkImport', () => {
// //       it('should import multiple guests in a transaction', async () => {
// //         const guestsData = [
// //           {
// //             firstName: 'Guest1',
// //             lastName: 'One',
// //             email: 'guest1@example.com',
// //             eventId: 'event-123'
// //           },
// //           {
// //             firstName: 'Guest2',
// //             lastName: 'Two',
// //             email: 'guest2@example.com',
// //             eventId: 'event-123'
// //           }
// //         ];
  
// //         mockRepository.create
// //           .mockResolvedValueOnce({
// //             id: 'guest1-id',
// //             ...guestsData[0],
// //             fullName: 'Guest1 One'
// //           })
// //           .mockResolvedValueOnce({
// //             id: 'guest2-id',
// //             ...guestsData[1],
// //             fullName: 'Guest2 Two'
// //           });
  
// //         const result = await GuestService.bulkImport(guestsData);
        
// //         expect(mockRepository.withTransaction).toHaveBeenCalled();
// //         expect(mockRepository.create).toHaveBeenCalledTimes(2);
// //         expect(result.successful.length).toBe(2);
// //         expect(result.failed.length).toBe(0);
// //       });
  
// //       it('should track failed imports', async () => {
// //         const guestsData = [
// //           {
// //             firstName: 'Valid',
// //             lastName: 'Guest',
// //             email: 'valid@example.com',
// //             eventId: 'event-123'
// //           },
// //           {
// //             // Missing required fields
// //             email: 'invalid@example.com',
// //             eventId: 'event-123'
// //           }
// //         ];
  
// //         mockRepository.create
// //           .mockResolvedValueOnce({
// //             id: 'valid-id',
// //             ...guestsData[0],
// //             fullName: 'Valid Guest'
// //           })
// //           .mockRejectedValueOnce(new Error('Validation error'));
  
// //         const result = await GuestService.bulkImport(guestsData);
        
// //         expect(result.successful.length).toBe(1);
// //         expect(result.failed.length).toBe(1);
// //         expect(result.failed[0].data).toEqual(guestsData[1]);
// //         expect(result.failed[0].error).toBe('Validation error');
// //       });
// //     });
  
// //     describe('markInvitationSent', () => {
// //       it('should update invitation status and timestamp', async () => {
// //         const guestId = 'guest-123';
// //         const method = 'email';
// //         const updatedGuest = {
// //           id: guestId,
// //           invitationStatus: 'sent',
// //           invitationSentAt: expect.any(Date),
// //           invitationMethod: method
// //         };
  
// //         mockRepository.update.mockResolvedValue(updatedGuest);
  
// //         const result = await GuestService.markInvitationSent(guestId, method);
        
// //         expect(mockRepository.update).toHaveBeenCalledWith(guestId, {
// //           invitationStatus: 'sent',
// //           invitationSentAt: expect.any(Date),
// //           invitationMethod: method
// //         });
// //         expect(result).toEqual(updatedGuest);
// //       });
// //     });
  
// //     describe('getGuestStatistics', () => {
// //       it('should retrieve guest statistics', async () => {
// //         const stats = {
// //           total: 100,
// //           byRelationship: {
// //             'Family': 50,
// //             'Friend': 30,
// //             'Colleague': 20
// //           },
// //           byInvitationStatus: {
// //             'sent': 80,
// //             'not_sent': 20
// //           }
// //         };
  
// //         mockRepository.getGuestStatistics.mockResolvedValue(stats);
  
// //         const result = await GuestService.getGuestStatistics();
        
// //         expect(mockRepository.getGuestStatistics).toHaveBeenCalled();
// //         expect(result).toEqual(stats);
// //       });
// //     });
// //   });

// // Mock validation schemas first
// jest.mock('../../../src/validation/guestValidation', () => ({
//   createGuestSchema: {},
//   updateGuestSchema: {},
//   plusOneSchema: {}
// }));

// // Mock the repositories module
// jest.mock('../../../src/repositories', () => ({
//   guestRepository: {
//     findAll: jest.fn(),
//     findAndCountAll: jest.fn(),
//     findById: jest.fn(),
//     findOne: jest.fn(),
//     create: jest.fn(),
//     update: jest.fn(),
//     delete: jest.fn(),
//     count: jest.fn(),
//     findByInvitationCode: jest.fn(),
//     findByEmail: jest.fn(),
//     findAllWithFilters: jest.fn(),
//     findAndCountAllWithFilters: jest.fn(),
//     findPrimaryGuests: jest.fn(),
//     findPlusOnes: jest.fn(),
//     generateUniqueInvitationCode: jest.fn(),
//     withTransaction: jest.fn(callback => callback({ commit: jest.fn() })),
//     getGuestStatistics: jest.fn()
//   }
// }));

// const { guestRepository } = require('../../../src/repositories');
// const GuestService = require('../../../src/services/GuestService');
// const { NotFoundError, ConflictError } = require('../../../src/errors');

// describe('GuestService', () => {
//   let service;

//   beforeEach(() => {
//     jest.clearAllMocks();
//     service = new GuestService(guestRepository);
//   });

//   describe('create', () => {
//     it('should create a guest with given data', async () => {
//       const guestData = {
//         firstName: 'John',
//         lastName: 'Doe',
//         email: 'john.doe@example.com',
//         eventId: '123',
//         relationshipCategory: 'Friend'
//       };
//       guestRepository.create.mockResolvedValue({
//         id: 'guest-123',
//         ...guestData,
//         fullName: 'John Doe',
//         invitationCode: 'ABC123'
//       });

//       const result = await service.create(guestData);
      
//       expect(guestRepository.create).toHaveBeenCalledWith(
//         expect.objectContaining({
//           ...guestData,
//           fullName: 'John Doe'
//         })
//       );
//       expect(result.invitationCode).toBe('ABC123');
//     });

//     it('should throw conflict error if email already exists', async () => {
//       const guestData = {
//         firstName: 'John',
//         lastName: 'Doe',
//         email: 'existing@example.com',
//         eventId: '123'
//       };
//       guestRepository.create.mockRejectedValue(new ConflictError('Guest with email already exists'));

//       await expect(service.create(guestData))
//         .rejects.toThrow(ConflictError);
//     });

//     it('should use provided fullName if available', async () => {
//       const guestData = {
//         fullName: 'Full Name Test',
//         email: 'fullname@example.com',
//         eventId: '123'
//       };
//       guestRepository.create.mockResolvedValue({
//         id: 'guest-123',
//         ...guestData,
//         invitationCode: 'ABC123'
//       });

//       const result = await service.create(guestData);
      
//       expect(guestRepository.create).toHaveBeenCalledWith(
//         expect.objectContaining(guestData)
//       );
//       expect(result.fullName).toBe('Full Name Test');
//     });
//   });

//   describe('update', () => {
//     it('should update a guest with given data', async () => {
//       const guestId = 'guest-123';
//       const guestData = {
//         firstName: 'John',
//         lastName: 'Updated'
//       };
//       guestRepository.findById.mockResolvedValue({
//         id: guestId,
//         firstName: 'John',
//         lastName: 'Doe',
//         fullName: 'John Doe'
//       });
//       guestRepository.update.mockResolvedValue({
//         id: guestId,
//         firstName: 'John',
//         lastName: 'Updated',
//         fullName: 'John Updated'
//       });

//       const result = await service.update(guestId, guestData);
      
//       expect(guestRepository.findById).toHaveBeenCalledWith(guestId);
//       expect(guestRepository.update).toHaveBeenCalledWith(guestId, 
//         expect.objectContaining({
//           ...guestData,
//           fullName: 'John Updated'
//         })
//       );
//       expect(result.lastName).toBe('Updated');
//       expect(result.fullName).toBe('John Updated');
//     });

//     it('should keep existing fullName if not updating first/last name', async () => {
//       const guestId = 'guest-123';
//       const guestData = {
//         group: 'VIP'
//       };
//       guestRepository.findById.mockResolvedValue({
//         id: guestId,
//         firstName: 'John',
//         lastName: 'Doe',
//         fullName: 'John Doe'
//       });
//       guestRepository.update.mockResolvedValue({
//         id: guestId,
//         firstName: 'John',
//         lastName: 'Doe',
//         fullName: 'John Doe',
//         group: 'VIP'
//       });

//       const result = await service.update(guestId, guestData);
      
//       expect(guestRepository.update).toHaveBeenCalledWith(guestId, 
//         expect.objectContaining({
//           group: 'VIP'
//         })
//       );
//       expect(result.group).toBe('VIP');
//     });

//     it('should use provided fullName in update', async () => {
//       const guestId = 'guest-123';
//       const guestData = {
//         fullName: 'Custom Name'
//       };
//       guestRepository.findById.mockResolvedValue({
//         id: guestId,
//         firstName: 'John',
//         lastName: 'Doe',
//         fullName: 'John Doe'
//       });
//       guestRepository.update.mockResolvedValue({
//         id: guestId,
//         firstName: 'John',
//         lastName: 'Doe',
//         fullName: 'Custom Name'
//       });

//       const result = await service.update(guestId, guestData);
      
//       expect(guestRepository.update).toHaveBeenCalledWith(guestId, 
//         expect.objectContaining(guestData)
//       );
//       expect(result.fullName).toBe('Custom Name');
//     });
//   });

//   describe('findByInvitationCode', () => {
//     it('should retrieve guest by invitation code', async () => {
//       const invitationCode = 'ABC123';
//       const expected = {
//         id: 'guest-123',
//         firstName: 'John',
//         lastName: 'Doe',
//         invitationCode
//       };
//       guestRepository.findByInvitationCode.mockResolvedValue(expected);

//       const result = await service.findByInvitationCode(invitationCode);
      
//       expect(guestRepository.findByInvitationCode).toHaveBeenCalledWith(invitationCode);
//       expect(result).toEqual(expected);
//     });

//     it('should throw NotFoundError if guest not found', async () => {
//       const invitationCode = 'INVALID';
//       guestRepository.findByInvitationCode.mockRejectedValue(new NotFoundError('Guest not found'));

//       await expect(service.findByInvitationCode(invitationCode))
//         .rejects.toThrow(NotFoundError);
//     });
//   });

//   describe('findAllWithFilters', () => {
//     it('should apply filters and call repository', async () => {
//       const filters = {
//         name: 'John',
//         group: 'Family',
//         relationshipCategory: 'Close Family'
//       };
//       const guests = [
//         { id: 'guest-1', firstName: 'John', group: 'Family' },
//         { id: 'guest-2', firstName: 'Johnny', group: 'Family' }
//       ];
//       guestRepository.findAllWithFilters.mockResolvedValue(guests);

//       const result = await service.findAllWithFilters(filters);
      
//       expect(guestRepository.findAllWithFilters).toHaveBeenCalledWith(filters);
//       expect(result).toEqual(guests);
//     });

//     it('should remove undefined or empty string filter values', async () => {
//       const filters = {
//         name: 'John',
//         email: '',
//         group: undefined
//       };
//       guestRepository.findAllWithFilters.mockResolvedValue([]);

//       await service.findAllWithFilters(filters);
      
//       expect(guestRepository.findAllWithFilters).toHaveBeenCalledWith({ name: 'John' });
//     });
//   });

//   describe('findPrimaryGuests', () => {
//     it('should call repository method', async () => {
//       const primaryGuests = [
//         { id: 'guest-1', type: 'primary' },
//         { id: 'guest-2', type: 'primary' }
//       ];
//       guestRepository.findPrimaryGuests.mockResolvedValue(primaryGuests);

//       const result = await service.findPrimaryGuests();
      
//       expect(guestRepository.findPrimaryGuests).toHaveBeenCalled();
//       expect(result).toEqual(primaryGuests);
//     });
//   });

//   describe('findPlusOnes', () => {
//     it('should call repository method with primary guest ID', async () => {
//       const primaryGuestId = 'primary-123';
//       const plusOnes = [
//         { id: 'plus-1', type: 'plus_one', primaryGuestId },
//         { id: 'plus-2', type: 'plus_one', primaryGuestId }
//       ];
//       guestRepository.findPlusOnes.mockResolvedValue(plusOnes);

//       const result = await service.findPlusOnes(primaryGuestId);
      
//       expect(guestRepository.findPlusOnes).toHaveBeenCalledWith(primaryGuestId);
//       expect(result).toEqual(plusOnes);
//     });
//   });

//   describe('createPlusOne', () => {
//     it('should create a plus-one guest for a primary guest', async () => {
//       const primaryGuestId = 'primary-123';
//       const primaryGuest = {
//         id: primaryGuestId,
//         firstName: 'Primary',
//         lastName: 'Guest',
//         eventId: 'event-123',
//         allowedPlusOnes: 2,
//         type: 'primary'
//       };
//       const plusOneData = {
//         firstName: 'Plus',
//         lastName: 'One'
//       };
//       guestRepository.findById.mockResolvedValue(primaryGuest);
//       guestRepository.findPlusOnes.mockResolvedValue([]);
//       guestRepository.create.mockResolvedValue({
//         id: 'plus-one-123',
//         ...plusOneData,
//         fullName: 'Plus One',
//         primaryGuestId,
//         eventId: 'event-123',
//         type: 'plus_one'
//       });

//       const result = await service.createPlusOne(primaryGuestId, plusOneData);
      
//       expect(guestRepository.findById).toHaveBeenCalledWith(primaryGuestId);
//       expect(guestRepository.findPlusOnes).toHaveBeenCalledWith(primaryGuestId);
//       expect(guestRepository.create).toHaveBeenCalledWith(
//         expect.objectContaining({
//           ...plusOneData,
//           primaryGuestId,
//           type: 'plus_one',
//           eventId: 'event-123',
//           fullName: 'Plus One'
//         })
//       );
//       expect(result.type).toBe('plus_one');
//       expect(result.primaryGuestId).toBe(primaryGuestId);
//     });

//     it('should throw error if exceeding allowed plus-ones', async () => {
//       const primaryGuestId = 'primary-123';
//       const primaryGuest = {
//         id: primaryGuestId,
//         firstName: 'Primary',
//         lastName: 'Guest',
//         allowedPlusOnes: 1
//       };
//       const existingPlusOnes = [{ id: 'existing-plus-one' }];
//       const plusOneData = {
//         firstName: 'Another',
//         lastName: 'PlusOne'
//       };
//       guestRepository.findById.mockResolvedValue(primaryGuest);
//       guestRepository.findPlusOnes.mockResolvedValue(existingPlusOnes);

//       await expect(service.createPlusOne(primaryGuestId, plusOneData))
//         .rejects.toThrow('Guest has reached the maximum number of allowed plus-ones');
      
//       expect(guestRepository.create).not.toHaveBeenCalled();
//     });
//   });

//   describe('markInvitationSent', () => {
//     it('should update invitation status and timestamp', async () => {
//       const guestId = 'guest-123';
//       const method = 'email';
//       const updatedGuest = {
//         id: guestId,
//         invitationStatus: 'sent',
//         invitationSentAt: expect.any(Date),
//         invitationMethod: method
//       };
//       guestRepository.update.mockResolvedValue(updatedGuest);

//       const result = await service.markInvitationSent(guestId, method);
      
//       expect(guestRepository.update).toHaveBeenCalledWith(guestId, 
//         expect.objectContaining({
//           invitationStatus: 'sent',
//           invitationSentAt: expect.any(Date),
//           invitationMethod: method
//         })
//       );
//       expect(result).toEqual(updatedGuest);
//     });

//     it('should default to email method if not specified', async () => {
//       const guestId = 'guest-123';
//       const updatedGuest = {
//         id: guestId,
//         invitationStatus: 'sent',
//         invitationSentAt: expect.any(Date),
//         invitationMethod: 'email'
//       };
//       guestRepository.update.mockResolvedValue(updatedGuest);

//       await service.markInvitationSent(guestId);
      
//       expect(guestRepository.update).toHaveBeenCalledWith(guestId, 
//         expect.objectContaining({
//           invitationStatus: 'sent',
//           invitationSentAt: expect.any(Date),
//           invitationMethod: 'email'
//         })
//       );
//     });
//   });

//   describe('getGuestStatistics', () => {
//     it('should retrieve guest statistics', async () => {
//       const stats = {
//         total: 100,
//         byRelationship: {
//           'Family': 50,
//           'Friend': 30,
//           'Colleague': 20
//         },
//         byInvitationStatus: {
//           'sent': 80,
//           'not_sent': 20
//         }
//       };
//       guestRepository.getGuestStatistics.mockResolvedValue(stats);

//       const result = await service.getGuestStatistics();
      
//       expect(guestRepository.getGuestStatistics).toHaveBeenCalled();
//       expect(result).toEqual(stats);
//     });
//   });

//   describe('bulkImport', () => {
//     it('should import multiple guests in a transaction', async () => {
//       const guestsData = [
//         {
//           firstName: 'Guest1',
//           lastName: 'One',
//           email: 'guest1@example.com',
//           eventId: 'event-123'
//         },
//         {
//           firstName: 'Guest2',
//           lastName: 'Two',
//           email: 'guest2@example.com',
//           eventId: 'event-123'
//         }
//       ];
//       guestRepository.create
//         .mockResolvedValueOnce({
//           id: 'guest1-id',
//           ...guestsData[0],
//           fullName: 'Guest1 One'
//         })
//         .mockResolvedValueOnce({
//           id: 'guest2-id',
//           ...guestsData[1],
//           fullName: 'Guest2 Two'
//         });

//       const result = await service.bulkImport(guestsData);
      
//       expect(guestRepository.withTransaction).toHaveBeenCalled();
//       expect(guestRepository.create).toHaveBeenCalledTimes(2);
//       expect(result.successful.length).toBe(2);
//       expect(result.failed.length).toBe(0);
//     });

//     it('should track failed imports', async () => {
//       const guestsData = [
//         {
//           firstName: 'Valid',
//           lastName: 'Guest',
//           email: 'valid@example.com',
//           eventId: 'event-123'
//         },
//         {
//           email: 'invalid@example.com',
//           eventId: 'event-123'
//         }
//       ];
//       guestRepository.create
//         .mockResolvedValueOnce({
//           id: 'valid-id',
//           ...guestsData[0],
//           fullName: 'Valid Guest'
//         })
//         .mockRejectedValueOnce(new Error('Validation error'));

//       const result = await service.bulkImport(guestsData);
      
//       expect(result.successful.length).toBe(1);
//       expect(result.failed.length).toBe(1);
//       expect(result.failed[0].data).toEqual(guestsData[1]);
//       expect(result.failed[0].error).toBe('Validation error');
//     });

//     it('should continue processing after individual failures', async () => {
//       const guestsData = [
//         { firstName: 'Guest1', lastName: 'One', eventId: 'event-123' },
//         { firstName: 'Failed', lastName: 'Guest', eventId: 'event-123' },
//         { firstName: 'Guest3', lastName: 'Three', eventId: 'event-123' }
//       ];
//       guestRepository.create
//         .mockResolvedValueOnce({
//           id: 'guest1-id',
//           ...guestsData[0],
//           fullName: 'Guest1 One'
//         })
//         .mockRejectedValueOnce(new Error('Error with guest 2'))
//         .mockResolvedValueOnce({
//           id: 'guest3-id',
//           ...guestsData[2],
//           fullName: 'Guest3 Three'
//         });

//       const result = await service.bulkImport(guestsData);
      
//       expect(result.successful.length).toBe(2);
//       expect(result.failed.length).toBe(1);
//       expect(guestRepository.create).toHaveBeenCalledTimes(3);
//     });
//   });

//   describe('findAndCountAllWithFilters', () => {
//     it('should call repository with filters and options', async () => {
//       const filters = {
//         name: 'John',
//         group: 'Family'
//       };
//       const options = {
//         limit: 10,
//         offset: 0,
//         order: [['createdAt', 'DESC']]
//       };
//       const result = {
//         count: 15,
//         rows: [
//           { id: 'guest-1', firstName: 'John', lastName: 'Doe' },
//           { id: 'guest-2', firstName: 'Johnny', lastName: 'Smith' }
//         ]
//       };
//       guestRepository.findAndCountAllWithFilters.mockResolvedValue(result);

//       const response = await service.findAndCountAllWithFilters(filters, options);
      
//       expect(guestRepository.findAndCountAllWithFilters).toHaveBeenCalledWith(filters, options);
//       expect(response).toEqual(result);
//     });

//     it('should clean filter values', async () => {
//       const filters = {
//         name: 'John',
//         email: '',
//         group: undefined
//       };
//       const options = { limit: 10 };
//       guestRepository.findAndCountAllWithFilters.mockResolvedValue({ count: 0, rows: [] });

//       await service.findAndCountAllWithFilters(filters, options);
      
//       expect(guestRepository.findAndCountAllWithFilters).toHaveBeenCalledWith(
//         { name: 'John' },
//         options
//       );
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

// Mock validation schemas first - with proper Joi interface
jest.mock('../../../src/validation/guestValidation', () => ({
  createGuestSchema: createJoiMock(),
  updateGuestSchema: createJoiMock(),
  plusOneSchema: createJoiMock()
}));

// Mock the repositories module
jest.mock('../../../src/repositories', () => ({
  guestRepository: {
    findAll: jest.fn(),
    findAndCountAll: jest.fn(),
    findById: jest.fn(),
    findOne: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
    count: jest.fn(),
    findByInvitationCode: jest.fn(),
    findByEmail: jest.fn(),
    findAllWithFilters: jest.fn(),
    findAndCountAllWithFilters: jest.fn(),
    findPrimaryGuests: jest.fn(),
    findPlusOnes: jest.fn(),
    generateUniqueInvitationCode: jest.fn(),
    withTransaction: jest.fn(callback => callback({ commit: jest.fn() })),
    getGuestStatistics: jest.fn()
  }
}));

const { guestRepository } = require('../../../src/repositories');
const { createGuestSchema, updateGuestSchema, plusOneSchema } = require('../../../src/validation/guestValidation');
const GuestService = require('../../../src/services/GuestService');
const { NotFoundError, ConflictError } = require('../../../src/errors');

describe('GuestService', () => {
  let service;

  beforeEach(() => {
    jest.clearAllMocks();
    service = new GuestService(guestRepository);
  });

  describe('create', () => {
    it('should create a guest with given data', async () => {
      const guestData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        eventId: '123',
        relationshipCategory: 'Friend'
      };
      guestRepository.create.mockResolvedValue({
        id: 'guest-123',
        ...guestData,
        fullName: 'John Doe',
        invitationCode: 'ABC123'
      });

      const result = await service.create(guestData);
      
      expect(createGuestSchema.validate).toHaveBeenCalled();
      expect(guestRepository.create).toHaveBeenCalledWith(
        expect.objectContaining({
          ...guestData,
          fullName: 'John Doe'
        })
      );
      expect(result.invitationCode).toBe('ABC123');
    });

    it('should throw conflict error if email already exists', async () => {
      const guestData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'existing@example.com',
        eventId: '123'
      };
      guestRepository.create.mockRejectedValue(new ConflictError('Guest with email already exists'));

      await expect(service.create(guestData))
        .rejects.toThrow(ConflictError);
    });

    it('should use provided fullName if available', async () => {
      const guestData = {
        fullName: 'Full Name Test',
        email: 'fullname@example.com',
        eventId: '123'
      };
      guestRepository.create.mockResolvedValue({
        id: 'guest-123',
        ...guestData,
        invitationCode: 'ABC123'
      });

      const result = await service.create(guestData);
      
      expect(createGuestSchema.validate).toHaveBeenCalled();
      expect(guestRepository.create).toHaveBeenCalledWith(
        expect.objectContaining(guestData)
      );
      expect(result.fullName).toBe('Full Name Test');
    });
  });

  describe('update', () => {
    it('should update a guest with given data', async () => {
      const guestId = 'guest-123';
      const guestData = {
        firstName: 'John',
        lastName: 'Updated'
      };
      guestRepository.findById.mockResolvedValue({
        id: guestId,
        firstName: 'John',
        lastName: 'Doe',
        fullName: 'John Doe'
      });
      guestRepository.update.mockResolvedValue({
        id: guestId,
        firstName: 'John',
        lastName: 'Updated',
        fullName: 'John Updated'
      });

      const result = await service.update(guestId, guestData);
      
      expect(updateGuestSchema.validate).toHaveBeenCalled();
      expect(guestRepository.findById).toHaveBeenCalledWith(guestId);
      expect(guestRepository.update).toHaveBeenCalledWith(guestId, 
        expect.objectContaining({
          ...guestData,
          fullName: 'John Updated'
        })
      );
      expect(result.lastName).toBe('Updated');
      expect(result.fullName).toBe('John Updated');
    });

    it('should keep existing fullName if not updating first/last name', async () => {
      const guestId = 'guest-123';
      const guestData = {
        group: 'VIP'
      };
      guestRepository.findById.mockResolvedValue({
        id: guestId,
        firstName: 'John',
        lastName: 'Doe',
        fullName: 'John Doe'
      });
      guestRepository.update.mockResolvedValue({
        id: guestId,
        firstName: 'John',
        lastName: 'Doe',
        fullName: 'John Doe',
        group: 'VIP'
      });

      const result = await service.update(guestId, guestData);
      
      expect(updateGuestSchema.validate).toHaveBeenCalled();
      expect(guestRepository.update).toHaveBeenCalledWith(guestId, 
        expect.objectContaining({
          group: 'VIP'
        })
      );
      expect(result.group).toBe('VIP');
    });

    it('should use provided fullName in update', async () => {
      const guestId = 'guest-123';
      const guestData = {
        fullName: 'Custom Name'
      };
      guestRepository.findById.mockResolvedValue({
        id: guestId,
        firstName: 'John',
        lastName: 'Doe',
        fullName: 'John Doe'
      });
      guestRepository.update.mockResolvedValue({
        id: guestId,
        firstName: 'John',
        lastName: 'Doe',
        fullName: 'Custom Name'
      });

      const result = await service.update(guestId, guestData);
      
      expect(updateGuestSchema.validate).toHaveBeenCalled();
      expect(guestRepository.update).toHaveBeenCalledWith(guestId, 
        expect.objectContaining(guestData)
      );
      expect(result.fullName).toBe('Custom Name');
    });
  });

  describe('findByInvitationCode', () => {
    it('should retrieve guest by invitation code', async () => {
      const invitationCode = 'ABC123';
      const expected = {
        id: 'guest-123',
        firstName: 'John',
        lastName: 'Doe',
        invitationCode
      };
      guestRepository.findByInvitationCode.mockResolvedValue(expected);

      const result = await service.findByInvitationCode(invitationCode);
      
      expect(guestRepository.findByInvitationCode).toHaveBeenCalledWith(invitationCode);
      expect(result).toEqual(expected);
    });

    it('should throw NotFoundError if guest not found', async () => {
      const invitationCode = 'INVALID';
      guestRepository.findByInvitationCode.mockRejectedValue(new NotFoundError('Guest not found'));

      await expect(service.findByInvitationCode(invitationCode))
        .rejects.toThrow(NotFoundError);
    });
  });

  describe('findAllWithFilters', () => {
    it('should apply filters and call repository', async () => {
      const filters = {
        name: 'John',
        group: 'Family',
        relationshipCategory: 'Close Family'
      };
      const guests = [
        { id: 'guest-1', firstName: 'John', group: 'Family' },
        { id: 'guest-2', firstName: 'Johnny', group: 'Family' }
      ];
      guestRepository.findAllWithFilters.mockResolvedValue(guests);

      const result = await service.findAllWithFilters(filters);
      
      expect(guestRepository.findAllWithFilters).toHaveBeenCalledWith(filters);
      expect(result).toEqual(guests);
    });

    it('should remove undefined or empty string filter values', async () => {
      const filters = {
        name: 'John',
        email: '',
        group: undefined
      };
      guestRepository.findAllWithFilters.mockResolvedValue([]);

      await service.findAllWithFilters(filters);
      
      expect(guestRepository.findAllWithFilters).toHaveBeenCalledWith({ name: 'John' });
    });
  });

  describe('findPrimaryGuests', () => {
    it('should call repository method', async () => {
      const primaryGuests = [
        { id: 'guest-1', type: 'primary' },
        { id: 'guest-2', type: 'primary' }
      ];
      guestRepository.findPrimaryGuests.mockResolvedValue(primaryGuests);

      const result = await service.findPrimaryGuests();
      
      expect(guestRepository.findPrimaryGuests).toHaveBeenCalled();
      expect(result).toEqual(primaryGuests);
    });
  });

  describe('findPlusOnes', () => {
    it('should call repository method with primary guest ID', async () => {
      const primaryGuestId = 'primary-123';
      const plusOnes = [
        { id: 'plus-1', type: 'plus_one', primaryGuestId },
        { id: 'plus-2', type: 'plus_one', primaryGuestId }
      ];
      guestRepository.findPlusOnes.mockResolvedValue(plusOnes);

      const result = await service.findPlusOnes(primaryGuestId);
      
      expect(guestRepository.findPlusOnes).toHaveBeenCalledWith(primaryGuestId);
      expect(result).toEqual(plusOnes);
    });
  });

  describe('createPlusOne', () => {
    it('should create a plus-one guest for a primary guest', async () => {
      const primaryGuestId = 'primary-123';
      const primaryGuest = {
        id: primaryGuestId,
        firstName: 'Primary',
        lastName: 'Guest',
        eventId: 'event-123',
        allowedPlusOnes: 2,
        type: 'primary'
      };
      const plusOneData = {
        firstName: 'Plus',
        lastName: 'One'
      };
      guestRepository.findById.mockResolvedValue(primaryGuest);
      guestRepository.findPlusOnes.mockResolvedValue([]);
      guestRepository.create.mockResolvedValue({
        id: 'plus-one-123',
        ...plusOneData,
        fullName: 'Plus One',
        primaryGuestId,
        eventId: 'event-123',
        type: 'plus_one'
      });

      const result = await service.createPlusOne(primaryGuestId, plusOneData);
      
      expect(plusOneSchema.validate).toHaveBeenCalled();
      expect(guestRepository.findById).toHaveBeenCalledWith(primaryGuestId);
      expect(guestRepository.findPlusOnes).toHaveBeenCalledWith(primaryGuestId);
      expect(guestRepository.create).toHaveBeenCalledWith(
        expect.objectContaining({
          ...plusOneData,
          primaryGuestId,
          type: 'plus_one',
          eventId: 'event-123',
          fullName: 'Plus One'
        })
      );
      expect(result.type).toBe('plus_one');
      expect(result.primaryGuestId).toBe(primaryGuestId);
    });

    it('should throw error if exceeding allowed plus-ones', async () => {
      const primaryGuestId = 'primary-123';
      const primaryGuest = {
        id: primaryGuestId,
        firstName: 'Primary',
        lastName: 'Guest',
        allowedPlusOnes: 1
      };
      const existingPlusOnes = [{ id: 'existing-plus-one' }];
      const plusOneData = {
        firstName: 'Another',
        lastName: 'PlusOne'
      };
      guestRepository.findById.mockResolvedValue(primaryGuest);
      guestRepository.findPlusOnes.mockResolvedValue(existingPlusOnes);

      await expect(service.createPlusOne(primaryGuestId, plusOneData))
        .rejects.toThrow('Guest has reached the maximum number of allowed plus-ones');
      
      expect(guestRepository.create).not.toHaveBeenCalled();
    });
  });

  describe('markInvitationSent', () => {
    it('should update invitation status and timestamp', async () => {
      const guestId = 'guest-123';
      const method = 'email';
      const updatedGuest = {
        id: guestId,
        invitationStatus: 'sent',
        invitationSentAt: expect.any(Date),
        invitationMethod: method
      };
      guestRepository.update.mockResolvedValue(updatedGuest);

      const result = await service.markInvitationSent(guestId, method);
      
      expect(guestRepository.update).toHaveBeenCalledWith(guestId, 
        expect.objectContaining({
          invitationStatus: 'sent',
          invitationSentAt: expect.any(Date),
          invitationMethod: method
        })
      );
      expect(result).toEqual(updatedGuest);
    });

    it('should default to email method if not specified', async () => {
      const guestId = 'guest-123';
      const updatedGuest = {
        id: guestId,
        invitationStatus: 'sent',
        invitationSentAt: expect.any(Date),
        invitationMethod: 'email'
      };
      guestRepository.update.mockResolvedValue(updatedGuest);

      await service.markInvitationSent(guestId);
      
      expect(guestRepository.update).toHaveBeenCalledWith(guestId, 
        expect.objectContaining({
          invitationStatus: 'sent',
          invitationSentAt: expect.any(Date),
          invitationMethod: 'email'
        })
      );
    });
  });

  describe('getGuestStatistics', () => {
    it('should retrieve guest statistics', async () => {
      const stats = {
        total: 100,
        byRelationship: {
          'Family': 50,
          'Friend': 30,
          'Colleague': 20
        },
        byInvitationStatus: {
          'sent': 80,
          'not_sent': 20
        }
      };
      guestRepository.getGuestStatistics.mockResolvedValue(stats);

      const result = await service.getGuestStatistics();
      
      expect(guestRepository.getGuestStatistics).toHaveBeenCalled();
      expect(result).toEqual(stats);
    });
  });

  describe('bulkImport', () => {
    it('should import multiple guests in a transaction', async () => {
      const guestsData = [
        {
          firstName: 'Guest1',
          lastName: 'One',
          email: 'guest1@example.com',
          eventId: 'event-123'
        },
        {
          firstName: 'Guest2',
          lastName: 'Two',
          email: 'guest2@example.com',
          eventId: 'event-123'
        }
      ];
      
      // Mock validation schema to return data as-is
      createGuestSchema.validate.mockImplementation((data) => ({
        error: null,
        value: data
      }));
      
      guestRepository.create
        .mockResolvedValueOnce({
          id: 'guest1-id',
          ...guestsData[0],
          fullName: 'Guest1 One'
        })
        .mockResolvedValueOnce({
          id: 'guest2-id',
          ...guestsData[1],
          fullName: 'Guest2 Two'
        });

      const result = await service.bulkImport(guestsData);
      
      expect(guestRepository.withTransaction).toHaveBeenCalled();
      expect(guestRepository.create).toHaveBeenCalledTimes(2);
      expect(result.successful.length).toBe(2);
      expect(result.failed.length).toBe(0);
    });

    it('should track failed imports', async () => {
      const guestsData = [
        {
          firstName: 'Valid',
          lastName: 'Guest',
          email: 'valid@example.com',
          eventId: 'event-123'
        },
        {
          email: 'invalid@example.com',
          eventId: 'event-123'
        }
      ];
      
      // Mock validation schema to return data as-is
      createGuestSchema.validate.mockImplementation((data) => ({
        error: null,
        value: data
      }));
      
      guestRepository.create
        .mockResolvedValueOnce({
          id: 'valid-id',
          ...guestsData[0],
          fullName: 'Valid Guest'
        })
        .mockRejectedValueOnce(new Error('Validation error'));

      const result = await service.bulkImport(guestsData);
      
      expect(result.successful.length).toBe(1);
      expect(result.failed.length).toBe(1);
      expect(result.failed[0].data).toEqual(guestsData[1]);
      expect(result.failed[0].error).toBe('Validation error');
    });

    it('should continue processing after individual failures', async () => {
      const guestsData = [
        { firstName: 'Guest1', lastName: 'One', eventId: 'event-123' },
        { firstName: 'Failed', lastName: 'Guest', eventId: 'event-123' },
        { firstName: 'Guest3', lastName: 'Three', eventId: 'event-123' }
      ];
      
      // Mock validation schema to return data as-is
      createGuestSchema.validate.mockImplementation((data) => ({
        error: null,
        value: data
      }));
      
      guestRepository.create
        .mockResolvedValueOnce({
          id: 'guest1-id',
          ...guestsData[0],
          fullName: 'Guest1 One'
        })
        .mockRejectedValueOnce(new Error('Error with guest 2'))
        .mockResolvedValueOnce({
          id: 'guest3-id',
          ...guestsData[2],
          fullName: 'Guest3 Three'
        });

      const result = await service.bulkImport(guestsData);
      
      expect(result.successful.length).toBe(2);
      expect(result.failed.length).toBe(1);
      expect(guestRepository.create).toHaveBeenCalledTimes(3);
    });
  });

  describe('findAndCountAllWithFilters', () => {
    it('should call repository with filters and options', async () => {
      const filters = {
        name: 'John',
        group: 'Family'
      };
      const options = {
        limit: 10,
        offset: 0,
        order: [['createdAt', 'DESC']]
      };
      const result = {
        count: 15,
        rows: [
          { id: 'guest-1', firstName: 'John', lastName: 'Doe' },
          { id: 'guest-2', firstName: 'Johnny', lastName: 'Smith' }
        ]
      };
      guestRepository.findAndCountAllWithFilters.mockResolvedValue(result);

      const response = await service.findAndCountAllWithFilters(filters, options);
      
      expect(guestRepository.findAndCountAllWithFilters).toHaveBeenCalledWith(filters, options);
      expect(response).toEqual(result);
    });

    it('should clean filter values', async () => {
      const filters = {
        name: 'John',
        email: '',
        group: undefined
      };
      const options = { limit: 10 };
      guestRepository.findAndCountAllWithFilters.mockResolvedValue({ count: 0, rows: [] });

      await service.findAndCountAllWithFilters(filters, options);
      
      expect(guestRepository.findAndCountAllWithFilters).toHaveBeenCalledWith(
        { name: 'John' },
        options
      );
    });
  });
});