// Mock dependencies for unit tests
jest.mock('sequelize', () => {
    const mockSequelize = {
      authenticate: jest.fn().mockResolvedValue(),
      transaction: jest.fn().mockResolvedValue({
        commit: jest.fn().mockResolvedValue(),
        rollback: jest.fn().mockResolvedValue()
      }),
      define: jest.fn().mockReturnValue({}),
      Op: {
        eq: Symbol('eq'),
        ne: Symbol('ne'),
        gt: Symbol('gt'),
        lt: Symbol('lt'),
        gte: Symbol('gte'),
        lte: Symbol('lte'),
        like: Symbol('like'),
        iLike: Symbol('iLike'),
        or: Symbol('or'),
        and: Symbol('and'),
        contains: Symbol('contains')
      }
    };
    
    const MockModel = function() {};
    MockModel.findAll = jest.fn().mockResolvedValue([]);
    MockModel.findOne = jest.fn().mockResolvedValue(null);
    MockModel.findByPk = jest.fn().mockResolvedValue(null);
    MockModel.create = jest.fn().mockResolvedValue({});
    MockModel.update = jest.fn().mockResolvedValue([1]);
    MockModel.destroy = jest.fn().mockResolvedValue(1);
    MockModel.bulkCreate = jest.fn().mockResolvedValue([]);
    MockModel.count = jest.fn().mockResolvedValue(0);
    MockModel.findAndCountAll = jest.fn().mockResolvedValue({
      count: 0,
      rows: []
    });
    
    return {
      Sequelize: jest.fn().mockImplementation(() => mockSequelize),
      ValidationError: jest.fn().mockImplementation(function(message, errors) {
        this.name = 'ValidationError';
        this.message = message;
        this.errors = errors || [];
      }),
      UniqueConstraintError: jest.fn().mockImplementation(function({ errors }) {
        this.name = 'UniqueConstraintError';
        this.message = 'Unique constraint error';
        this.errors = errors || [];
      }),
      ForeignKeyConstraintError: jest.fn().mockImplementation(function() {
        this.name = 'ForeignKeyConstraintError';
        this.message = 'Foreign key constraint error';
      }),
      DatabaseError: jest.fn().mockImplementation(function() {
        this.name = 'DatabaseError';
        this.message = 'Database error';
      }),
      ...mockSequelize,
      Model: MockModel
    };
  });
  
  // Mock winston logger
  jest.mock('../../src/utils/logger', () => ({
    error: jest.fn(),
    warn: jest.fn(),
    info: jest.fn(),
    debug: jest.fn()
  }));
  
  // Mock RequestContext
  jest.mock('../../src/utils/RequestContext', () => ({
    middleware: jest.fn().mockImplementation((req, res, next) => next()),
    set: jest.fn(),
    get: jest.fn(),
    has: jest.fn(),
    getOrganizationId: jest.fn(),
    getEventId: jest.fn(),
    getUserId: jest.fn(),
    setOrganization: jest.fn(),
    setEvent: jest.fn(),
    setUser: jest.fn()
  }));
  
  // Global setup for all tests
  beforeEach(() => {
    jest.clearAllMocks();
  });