export function sum(a: any, b: any): number {
  if (a === undefined || b === undefined) {
    throw new Error('Both a and b must be defined');
  }

  if (typeof a !== 'number' || typeof b !== 'number') {
    throw new TypeError('Both a and b must be numbers');
  }

  return a + b;
}

export function subtract(a: number, b: number): number {
  if (a === undefined || b === undefined) {
    throw new Error('Both a and b must be defined');
  }

  if (typeof a !== 'number' || typeof b !== 'number') {
    throw new TypeError('Both a and b must be numbers');
  }

  return a - b;
}

export function multiply(a: number, b: number): number {
  if (a === undefined || b === undefined) {
    throw new Error('Both a and b must be defined');
  }

  if (typeof a !== 'number' || typeof b !== 'number') {
    throw new TypeError('Both a and b must be numbers');
  }

  return a * b;
}

export function divide(a: number, b: number): number {
  if (a === undefined || b === undefined) {
    throw new Error('Both a and b must be defined');
  }

  if (typeof a !== 'number' || typeof b !== 'number') {
    throw new TypeError('Both a and b must be numbers');
  }

  if (b === 0) {
    throw new Error('Division by zero is not allowed');
  }

  return a / b;
}
