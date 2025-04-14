// const winston = require('winston');
// const logger = require('../../../src/utils/logger');

// jest.mock('winston', () => {
//   const mockFormat = {
//     combine: jest.fn().mockReturnThis(),
//     timestamp: jest.fn().mockReturnThis(),
//     errors: jest.fn().mockReturnThis(),
//     json: jest.fn().mockReturnThis(),
//     colorize: jest.fn().mockReturnThis(),
//     simple: jest.fn().mockReturnThis()
//   };
  
//   const mockTransport = jest.fn();
  
//   const mockLogger = {
//     info: jest.fn(),
//     warn: jest.fn(),
//     error: jest.fn(),
//     debug: jest.fn(),
//     add: jest.fn()
//   };
  
//   return {
//     format: mockFormat,
//     transports: {
//       Console: mockTransport,
//       File: mockTransport
//     },
//     createLogger: jest.fn().mockReturnValue(mockLogger)
//   };
// });

// describe('logger', () => {
//   beforeEach(() => {
//     jest.clearAllMocks();
//   });

//   it('should create a Winston logger instance', () => {
//     expect(winston.createLogger).toHaveBeenCalled();
//     expect(winston.transports.Console).toHaveBeenCalled();
//   });

//   it('should expose logging methods', () => {
//     expect(logger.info).toBeDefined();
//     expect(logger.warn).toBeDefined();
//     expect(logger.error).toBeDefined();
//     expect(logger.debug).toBeDefined();
//   });

//   it('should log messages with correct level', () => {
//     const message = 'Test message';
    
//     logger.info(message);
//     expect(winston.createLogger().info).toHaveBeenCalledWith(message);
    
//     logger.error(message);
//     expect(winston.createLogger().error).toHaveBeenCalledWith(message);
//   });

//   describe('production environment', () => {
//     let originalNodeEnv;
    
//     beforeAll(() => {
//       originalNodeEnv = process.env.NODE_ENV;
//       process.env.NODE_ENV = 'production';
//       // Re-require the logger to trigger production configuration
//       jest.resetModules();
//       require('../../../src/utils/logger');
//     });
    
//     afterAll(() => {
//       process.env.NODE_ENV = originalNodeEnv;
//     });
    
//     it('should add file transports in production', () => {
//       expect(winston.transports.File).toHaveBeenCalledTimes(2);
//       expect(winston.createLogger().add).toHaveBeenCalledTimes(2);
//     });
//   });
// });

// tests/unit/utils/logger.test.js

describe('logger', () => {
    // Clear module cache before tests
    beforeEach(() => {
      jest.resetModules();
      jest.clearAllMocks();
    });
  
    it('should create a Winston logger instance', () => {
      // Mock Winston before requiring logger
      const mockConsole = jest.fn();
      const mockCreateLogger = jest.fn().mockReturnValue({});
      
      jest.mock('winston', () => ({
        format: {
          combine: jest.fn().mockReturnThis(),
          timestamp: jest.fn().mockReturnThis(),
          errors: jest.fn().mockReturnThis(),
          json: jest.fn().mockReturnThis(),
          colorize: jest.fn().mockReturnThis(),
          simple: jest.fn().mockReturnThis()
        },
        transports: {
          Console: jest.fn().mockImplementation(() => mockConsole),
          File: jest.fn()
        },
        createLogger: mockCreateLogger
      }));
      
      // Now require the modules
      require('../../../src/utils/logger');
      
      // Verify Winston was used correctly
      expect(mockCreateLogger).toHaveBeenCalled();
      expect(require('winston').transports.Console).toHaveBeenCalled();
    });
  
    it('should expose logging methods', () => {
      // Mock Winston with simple methods
      jest.mock('winston', () => ({
        format: {
          combine: jest.fn().mockReturnThis(),
          timestamp: jest.fn().mockReturnThis(),
          errors: jest.fn().mockReturnThis(),
          json: jest.fn().mockReturnThis(),
          colorize: jest.fn().mockReturnThis(),
          simple: jest.fn().mockReturnThis()
        },
        transports: {
          Console: jest.fn(),
          File: jest.fn()
        },
        createLogger: jest.fn().mockReturnValue({
          info: jest.fn(),
          warn: jest.fn(),
          error: jest.fn(),
          debug: jest.fn()
        })
      }));
      
      const logger = require('../../../src/utils/logger');
      
      // Check methods exist
      expect(logger.info).toBeDefined();
      expect(logger.warn).toBeDefined();
      expect(logger.error).toBeDefined();
      expect(logger.debug).toBeDefined();
    });
  
    it('should log messages with correct level', () => {
      // Create mock functions for each log method
      const mockInfo = jest.fn();
      const mockError = jest.fn();
      
      // Mock Winston with our mock functions
      jest.mock('winston', () => ({
        format: {
          combine: jest.fn().mockReturnThis(),
          timestamp: jest.fn().mockReturnThis(),
          errors: jest.fn().mockReturnThis(),
          json: jest.fn().mockReturnThis(),
          colorize: jest.fn().mockReturnThis(),
          simple: jest.fn().mockReturnThis()
        },
        transports: {
          Console: jest.fn(),
          File: jest.fn()
        },
        createLogger: jest.fn().mockReturnValue({
          info: mockInfo,
          warn: jest.fn(),
          error: mockError,
          debug: jest.fn()
        })
      }));
      
      const logger = require('../../../src/utils/logger');
      const message = 'Test message';
      
      // Test each log level
      logger.info(message);
      expect(mockInfo).toHaveBeenCalledWith(message);
      
      logger.error(message);
      expect(mockError).toHaveBeenCalledWith(message);
    });
  
    describe('production environment', () => {
      let originalEnv;
      
      beforeAll(() => {
        originalEnv = process.env.NODE_ENV;
      });
      
      afterAll(() => {
        process.env.NODE_ENV = originalEnv;
      });
      
      it('should add file transports in production', () => {
        // Set production environment
        process.env.NODE_ENV = 'production';
        
        // Create mock for file transport and add method
        const mockFile = jest.fn();
        const mockAdd = jest.fn();
        
        // Mock Winston
        jest.mock('winston', () => ({
          format: {
            combine: jest.fn().mockReturnThis(),
            timestamp: jest.fn().mockReturnThis(),
            errors: jest.fn().mockReturnThis(),
            json: jest.fn().mockReturnThis(),
            colorize: jest.fn().mockReturnThis(),
            simple: jest.fn().mockReturnThis()
          },
          transports: {
            Console: jest.fn(),
            File: jest.fn().mockImplementation(() => mockFile)
          },
          createLogger: jest.fn().mockReturnValue({
            info: jest.fn(),
            warn: jest.fn(),
            error: jest.fn(),
            debug: jest.fn(),
            add: mockAdd
          })
        }));
        
        // Import logger in production mode
        require('../../../src/utils/logger');
        
        // Verify file transports are added
        const winston = require('winston');
        expect(winston.transports.File).toHaveBeenCalledTimes(2);
        expect(mockAdd).toHaveBeenCalledTimes(2);
      });
    });
  });