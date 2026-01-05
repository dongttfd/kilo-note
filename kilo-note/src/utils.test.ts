import { describe, it, expect } from '@jest/globals';

// Define the same ensureId function that's in App.tsx for testing
const ensureId = <T extends { id?: number }>(item: T): T & { id: number } => {
  if (item.id === undefined) {
    throw new Error('Item must have an id');
  }
  return item as T & { id: number };
};

describe('Utility Functions', () => {
  describe('ensureId', () => {
    it('should return the item when id is defined', () => {
      const item = { id: 1, title: 'Test Note' };
      const result = ensureId(item);
      expect(result).toEqual(item);
      expect(result.id).toBe(1);
    });

    it('should throw an error when id is undefined', () => {
      const item = { id: undefined, title: 'Test Note' };
      expect(() => ensureId(item)).toThrow('Item must have an id');
    });
  });
});