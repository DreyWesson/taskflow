const { 
    ApplicationError,
    NotFoundError,
    ValidationError,
    ConflictError,
    DatabaseError
  } = require('../../../src/errors');
  
  describe('Error Classes', () => {
    describe('ApplicationError', () => {
      it('should create error with default status code', () => {
        const error = new ApplicationError('Test error');
        
        expect(error).toBeInstanceOf(Error);
        expect(error.name).toBe('ApplicationError');
        expect(error.message).toBe('Test error');
        expect(error.statusCode).toBe(500);
        expect(error.metadata).toEqual({});
      });
  
      it('should create error with custom status code and metadata', () => {
        const metadata = { field: 'test', detail: 'Test detail' };
        const error = new ApplicationError('Test error', 418, metadata);
        
        expect(error.statusCode).toBe(418);
        expect(error.metadata).toEqual(metadata);
      });
  
      it('should convert to JSON format correctly', () => {
        const error = new ApplicationError('Test error', 400, { field: 'test' });
        const json = error.toJSON();
        
        expect(json).toHaveProperty('error');
        expect(json.error).toHaveProperty('name', 'ApplicationError');
        expect(json.error).toHaveProperty('message', 'Test error');
        expect(json.error).toHaveProperty('statusCode', 400);
        expect(json.error).toHaveProperty('metadata', { field: 'test' });
      });
    });
  
    describe('NotFoundError', () => {
      it('should create error with correct defaults', () => {
        const error = new NotFoundError('Resource not found');
        
        expect(error).toBeInstanceOf(ApplicationError);
        expect(error.name).toBe('NotFoundError');
        expect(error.message).toBe('Resource not found');
        expect(error.statusCode).toBe(404);
      });
  
      it('should allow custom metadata', () => {
        const metadata = { resourceType: 'User', id: '123' };
        const error = new NotFoundError('User not found', metadata);
        
        expect(error.metadata).toEqual(metadata);
      });
    });
  
    describe('ValidationError', () => {
      it('should create error with correct defaults', () => {
        const error = new ValidationError('Validation failed');
        
        expect(error).toBeInstanceOf(ApplicationError);
        expect(error.name).toBe('ValidationError');
        expect(error.message).toBe('Validation failed');
        expect(error.statusCode).toBe(422);
        expect(error.errors).toEqual([]);
      });
  
      it('should store validation errors', () => {
        const validationErrors = [
          { field: 'email', message: 'Email is required' },
          { field: 'password', message: 'Password must be at least 8 characters' }
        ];
        
        const error = new ValidationError('Validation failed', validationErrors);
        
        expect(error.errors).toEqual(validationErrors);
        expect(error.metadata.validationErrors).toEqual(validationErrors);
      });
    });
  
    describe('ConflictError', () => {
      it('should create error with correct defaults', () => {
        const error = new ConflictError('Resource conflict');
        
        expect(error).toBeInstanceOf(ApplicationError);
        expect(error.name).toBe('ConflictError');
        expect(error.message).toBe('Resource conflict');
        expect(error.statusCode).toBe(409);
      });
    });
  
    describe('DatabaseError', () => {
      it('should create error with correct defaults', () => {
        const error = new DatabaseError('Database operation failed');
        
        expect(error).toBeInstanceOf(ApplicationError);
        expect(error.name).toBe('DatabaseError');
        expect(error.message).toBe('Database operation failed');
        expect(error.statusCode).toBe(500);
      });
  
      it('should handle original DB error', () => {
        const originalError = {
          message: 'SQL error',
          code: 'ER_DUP_ENTRY',
          sql: 'INSERT INTO users...'
        };
        
        const error = new DatabaseError('Database operation failed', originalError);
        
        expect(error.originalError).toBe(originalError);
        expect(error.metadata.originalError).toHaveProperty('message', 'SQL error');
        expect(error.metadata.originalError).toHaveProperty('code', 'ER_DUP_ENTRY');
        expect(error.metadata.originalError).toHaveProperty('sql', 'INSERT INTO users...');
      });
    });
  });