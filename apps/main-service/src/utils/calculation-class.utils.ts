export class Calculation {
  static sum(a: any, b: any): number {
    this.checkNumbers(a, b);

    return a + b;
  }

  static subtract(a: number, b: number): number {
    this.checkNumbers(a, b);

    return a - b;
  }

  private static checkNumbers(a: any, b: any): void {
    if (a === undefined || b === undefined) {
      throw new Error('Both a and b must be defined');
    }

    if (typeof a !== 'number' || typeof b !== 'number') {
      throw new TypeError('Both a and b must be numbers');
    }
  }
}
