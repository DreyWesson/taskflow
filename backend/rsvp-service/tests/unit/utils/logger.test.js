const winston = require('winston');
const logger = require('../../../src/utils/logger');

jest.mock('winston', () => {
  const mockFormat = {
    combine: jest.fn().mockReturnThis(),
    timestamp: jest.fn().mockReturnThis(),
    errors: jest.fn().mockReturnThis(),
    json: jest.fn().mockReturnThis(),
    colorize: jest.fn().mockReturnThis(),
    simple: jest.fn().mockReturnThis()
  };
  
  const mockTransport = jest.fn();
  
  const mockLogger = {
    info: jest.fn(),
    warn: jest.fn(),
    error: jest.fn(),
    debug: jest.fn(),
    add: jest.fn()
  };
  
  return {
    format: mockFormat,
    transports: {
      Console: mockTransport,
      File: mockTransport
    },
    createLogger: jest.fn().mockReturnValue(mockLogger)
  };
});

describe('logger', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should create a Winston logger instance', () => {
    expect(winston.createLogger).toHaveBeenCalled();
    expect(winston.transports.Console).toHaveBeenCalled();
  });

  it('should expose logging methods', () => {
    expect(logger.info).toBeDefined();
    expect(logger.warn).toBeDefined();
    expect(logger.error).toBeDefined();
    expect(logger.debug).toBeDefined();
  });

  it('should log messages with correct level', () => {
    const message = 'Test message';
    
    logger.info(message);
    expect(winston.createLogger().info).toHaveBeenCalledWith(message);
    
    logger.error(message);
    expect(winston.createLogger().error).toHaveBeenCalledWith(message);
  });

  describe('production environment', () => {
    let originalNodeEnv;
    
    beforeAll(() => {
      originalNodeEnv = process.env.NODE_ENV;
      process.env.NODE_ENV = 'production';
      // Re-require the logger to trigger production configuration
      jest.resetModules();
      require('../../../src/utils/logger');
    });
    
    afterAll(() => {
      process.env.NODE_ENV = originalNodeEnv;
    });
    
    it('should add file transports in production', () => {
      expect(winston.transports.File).toHaveBeenCalledTimes(2);
      expect(winston.createLogger().add).toHaveBeenCalledTimes(2);
    });
  });
});