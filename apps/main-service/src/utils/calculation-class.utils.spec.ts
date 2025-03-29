import { Calculation } from './calculation-class.utils';

describe('Calculation', () => {
  describe('checkNumbers', () => {
    it('should throw an error if either argument is undefined', () => {
      expect(() => (Calculation as any).checkNumbers(undefined, 2)).toThrow(
        'Both a and b must be defined',
      );
      expect(() => (Calculation as any).checkNumbers(1, undefined)).toThrow(
        'Both a and b must be defined',
      );
      expect(() =>
        (Calculation as any).checkNumbers(undefined, undefined),
      ).toThrow('Both a and b must be defined');
    });

    it('should throw a TypeError if either argument is not a number', () => {
      expect(() => Calculation['checkNumbers']('1', 2)).toThrow(
        'Both a and b must be numbers',
      );
      expect(() => Calculation['checkNumbers'](1, '2')).toThrow(
        'Both a and b must be numbers',
      );
      expect(() => Calculation['checkNumbers']({}, 2)).toThrow(
        'Both a and b must be numbers',
      );
      expect(() => Calculation['checkNumbers'](1, [])).toThrow(
        'Both a and b must be numbers',
      );
    });

    it('should not throw an error if both arguments are numbers', () => {
      expect(() => Calculation['checkNumbers'](1, 2)).not.toThrow();
      expect(() => Calculation['checkNumbers'](-1, -2)).not.toThrow();
    });
  });

  describe('sum', () => {
    it('should return the sum of two numbers', () => {
      expect(Calculation.sum(1, 2)).toBe(3);
      expect(Calculation.sum(-1, 1)).toBe(0);
      expect(Calculation.sum(0, 0)).toBe(0);
      expect(Calculation.sum(-1, -1)).toBe(-2);
    });

    // it('should throw an error if either argument is undefined', () => {
    //   expect(() => Calculation.sum(undefined, 2)).toThrow(
    //     'Both a and b must be defined',
    //   );
    //   expect(() => Calculation.sum(1, undefined)).toThrow(
    //     'Both a and b must be defined',
    //   );
    //   expect(() => Calculation.sum(undefined, undefined)).toThrow(
    //     'Both a and b must be defined',
    //   );
    // });

    // it('should throw a TypeError if either argument is not a number', () => {
    //   expect(() => Calculation.sum('1', 2)).toThrow(
    //     'Both a and b must be numbers',
    //   );
    //   expect(() => Calculation.sum(1, '2')).toThrow(
    //     'Both a and b must be numbers',
    //   );
    //   expect(() => Calculation.sum({}, 2)).toThrow(
    //     'Both a and b must be numbers',
    //   );
    //   expect(() => Calculation.sum(1, [])).toThrow(
    //     'Both a and b must be numbers',
    //   );
    // });
  });
});
