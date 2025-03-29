import { sum } from './calculation.utils';

describe('sum', () => {
  it('should return the sum of two numbers', () => {
    expect(sum(1, 2)).toBe(3);
    expect(sum(-1, 1)).toBe(0);
    expect(sum(0, 0)).toBe(0);
    expect(sum(-1, -1)).toBe(-2);
  });

  it('should throw an error if either argument is undefined', () => {
    expect(() => sum(undefined, 2)).toThrow('Both a and b must be defined');
    expect(() => sum(1, undefined)).toThrow('Both a and b must be defined');
    expect(() => sum(undefined, undefined)).toThrow(
      'Both a and b must be defined',
    );
  });

  it('should throw a TypeError if either argument is not a number', () => {
    expect(() => sum('1', 2)).toThrow('Both a and b must be numbers');
    expect(() => sum(1, '2')).toThrow('Both a and b must be numbers');
    expect(() => sum({}, 2)).toThrow('Both a and b must be numbers');
    expect(() => sum(1, [])).toThrow('Both a and b must be numbers');
  });
});
