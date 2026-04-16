import { simpleCalculator, Action } from './index';

describe('simpleCalculator tests', () => {
  test('should add two numbers', () => {
    expect(
      simpleCalculator({ a: 7, b: 5, action: Action.Add }),
    ).toBe(12);
  });

  test('should subtract two numbers', () => {
    expect(
      simpleCalculator({ a: 7, b: 5, action: Action.Subtract }),
    ).toBe(2);
  });

  test('should multiply two numbers', () => {
    expect(
      simpleCalculator({ a: 7, b: 5, action: Action.Multiply }),
    ).toBe(35);
  });

  test('should divide two numbers', () => {
    expect(
      simpleCalculator({ a: 20, b: 5, action: Action.Divide }),
    ).toBe(4);
  });

  test('should exponentiate two numbers', () => {
    expect(
      simpleCalculator({ a: 2, b: 5, action: Action.Exponentiate }),
    ).toBe(32);
  });

  test('should return null for invalid action', () => {
    expect(simpleCalculator({ a: 2, b: 5, action: '%' })).toBeNull();
  });

  test('should return null for invalid arguments', () => {
    expect(simpleCalculator({ a: '2', b: 5, action: Action.Add })).toBeNull();
  });
});
