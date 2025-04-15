// __mocks__/models.js
module.exports = {
    sequelize: {
      transaction: jest.fn().mockImplementation(() => ({
        commit: jest.fn().mockResolvedValue(true),
        rollback: jest.fn().mockResolvedValue(true)
      })),
      authenticate: jest.fn().mockResolvedValue(true),
      sync: jest.fn().mockResolvedValue(true),
      close: jest.fn().mockResolvedValue(true)
    }
  };