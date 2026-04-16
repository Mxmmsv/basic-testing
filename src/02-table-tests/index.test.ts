import { simpleCalculator, Action } from './index';

const validCases = [
  { a: 1, b: 2, action: Action.Add, expected: 3 },
  { a: 10, b: 3, action: Action.Subtract, expected: 7 },
  { a: 4, b: 5, action: Action.Multiply, expected: 20 },
  { a: 20, b: 4, action: Action.Divide, expected: 5 },
  { a: 3, b: 4, action: Action.Exponentiate, expected: 81 },
];

const invalidCases = [
  { a: 1, b: 2, action: '?', expected: null },
  { a: '1', b: 2, action: Action.Add, expected: null },
  { a: 1, b: null, action: Action.Add, expected: null },
];

describe('simpleCalculator', () => {
  test.each(validCases)(
    'should calculate $a $action $b as $expected',
    ({ a, b, action, expected }) => {
      expect(simpleCalculator({ a, b, action })).toBe(expected);
    },
  );

  test.each(invalidCases)(
    'should return $expected for invalid input $a $action $b',
    ({ a, b, action, expected }) => {
      expect(simpleCalculator({ a, b, action })).toBe(expected);
    },
  );
});
