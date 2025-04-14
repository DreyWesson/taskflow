const { getPaginationOptions, getPaginationMetadata } = require('../../../src/utils/paginationUtils');

describe('paginationUtils', () => {
  describe('getPaginationOptions', () => {
    it('should return default values when no query params provided', () => {
      const result = getPaginationOptions({});
      expect(result).toEqual({
        page: 1,
        limit: 10,
        offset: 0
      });
    });

    it('should parse and use page and limit from query', () => {
      const result = getPaginationOptions({ page: '2', limit: '20' });
      expect(result).toEqual({
        page: 2,
        limit: 20,
        offset: 20
      });
    });

    it('should enforce minimum page of 1', () => {
      const result = getPaginationOptions({ page: '0' });
      expect(result.page).toBe(1);
      expect(result.offset).toBe(0);
    });

    it('should enforce minimum limit of 1', () => {
      const result = getPaginationOptions({ limit: '0' });
      expect(result.limit).toBe(1);
    });

    it('should enforce maximum limit of 100', () => {
      const result = getPaginationOptions({ limit: '200' });
      expect(result.limit).toBe(100);
    });

    it('should handle non-numeric values', () => {
      const result = getPaginationOptions({ page: 'abc', limit: 'xyz' });
      expect(result).toEqual({
        page: 1,
        limit: 10,
        offset: 0
      });
    });
  });

  describe('getPaginationMetadata', () => {
    it('should calculate pagination metadata correctly', () => {
      const options = { page: 2, limit: 10, offset: 10 };
      const totalItems = 25;
      
      const result = getPaginationMetadata(options, totalItems);
      
      expect(result).toEqual({
        page: 2,
        limit: 10,
        totalItems: 25,
        totalPages: 3,
        hasNextPage: true,
        hasPreviousPage: true
      });
    });

    it('should handle last page correctly', () => {
      const options = { page: 3, limit: 10, offset: 20 };
      const totalItems = 25;
      
      const result = getPaginationMetadata(options, totalItems);
      
      expect(result.hasNextPage).toBe(false);
      expect(result.hasPreviousPage).toBe(true);
    });

    it('should handle first page correctly', () => {
      const options = { page: 1, limit: 10, offset: 0 };
      const totalItems = 25;
      
      const result = getPaginationMetadata(options, totalItems);
      
      expect(result.hasNextPage).toBe(true);
      expect(result.hasPreviousPage).toBe(false);
    });

    it('should handle empty results correctly', () => {
      const options = { page: 1, limit: 10, offset: 0 };
      const totalItems = 0;
      
      const result = getPaginationMetadata(options, totalItems);
      
      expect(result.totalPages).toBe(0);
      expect(result.hasNextPage).toBe(false);
      expect(result.hasPreviousPage).toBe(false);
    });
  });
});