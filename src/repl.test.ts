import { describe, expect, test } from 'vitest';
import { cleanInput } from './repl.js';

describe.each([
  {
    input: '  hello  world  ',
    expected: ['hello', 'world'],
  },
  {
    input: '',
    expected: [],
  },
  {
    input: '   \t  \n  ',
    expected: [],
  },
  {
    input: 'PIKACHU',
    expected: ['pikachu'],
  },
  {
    input: '  Charmander  ',
    expected: ['charmander'],
  },
  {
    input: 'one\ttwo\nthree',
    expected: ['one', 'two', 'three'],
  },
  {
    input: 'a    b     c',
    expected: ['a', 'b', 'c'],
  },
  {
    input: 'Mixed CASE words',
    expected: ['mixed', 'case', 'words'],
  },
])('cleanInput($input)', ({ input, expected }) => {
  test(`Expected: ${expected}`, () => {
    const actual = cleanInput(input);

    expect(actual).toHaveLength(expected.length);
    for (const i in expected) {
      expect(actual[i]).toBe(expected[i]);
    }
  });
});
