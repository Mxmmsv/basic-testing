import { resolveValue, throwError } from './index';

describe('resolveValue', () => {
  test('should resolve provided value', async () => {
    await expect(resolveValue({ foo: 'bar' })).resolves.toEqual({ foo: 'bar' });
  });
});

describe('throwError', () => {
  test('should throw error with provided message', () => {
    expect(() => throwError('Kaboom!')).toThrow('Kaboom!');
  });

  test('should throw error with default message if message is not provided', () => {
    expect(() => throwError()).toThrow('Oops!');
  });
});

describe('throwCustomError', () => {
  test('should throw custom error', () => {
    // Write your test here
  });
});

describe('rejectCustomError', () => {
  test('should reject custom error', async () => {
    // Write your test here
  });
});
