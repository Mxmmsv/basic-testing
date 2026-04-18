import { existsSync } from 'fs';
import { readFile } from 'fs/promises';
import { join } from 'path';

jest.mock('fs', () => ({
  existsSync: jest.fn(() => false),
}));

jest.mock('fs/promises', () => ({
  readFile: jest.fn(),
}));

jest.mock('path', () => ({
  ...jest.requireActual<typeof import('path')>('path'),
  join: jest.fn(),
}));

import { doStuffByTimeout, doStuffByInterval, readFileAsynchronously } from '.';

describe('doStuffByTimeout', () => {
  beforeAll(() => {
    jest.useFakeTimers();
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  test('should set timeout with provided callback and timeout', () => {
    const callback = jest.fn();
    const timeoutSpy = jest.spyOn(global, 'setTimeout');

    doStuffByTimeout(callback, 500);

    expect(timeoutSpy).toHaveBeenCalledWith(callback, 500);
  });

  test('should call callback only after timeout', () => {
    const callback = jest.fn();

    doStuffByTimeout(callback, 500);

    jest.advanceTimersByTime(499);
    expect(callback).not.toHaveBeenCalled();

    jest.advanceTimersByTime(1);
    expect(callback).toHaveBeenCalledTimes(1);
  });
});

describe('doStuffByInterval', () => {
  beforeAll(() => {
    jest.useFakeTimers();
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  test('should set interval with provided callback and timeout', () => {
    const callback = jest.fn();
    const intervalSpy = jest.spyOn(global, 'setInterval');

    doStuffByInterval(callback, 250);

    expect(intervalSpy).toHaveBeenCalledWith(callback, 250);
  });

  test('should call callback multiple times after multiple intervals', () => {
    const callback = jest.fn();

    doStuffByInterval(callback, 250);

    jest.advanceTimersByTime(750);

    expect(callback).toHaveBeenCalledTimes(3);
  });
});

describe('readFileAsynchronously', () => {
  test('should call join with pathToFile', async () => {
    const mockedJoin = join as jest.MockedFunction<typeof join>;
    mockedJoin.mockReturnValue('virtual-path');

    await readFileAsynchronously('file.txt');

    expect(mockedJoin).toHaveBeenCalledWith(
      expect.stringContaining('06-mocking-node-api'),
      'file.txt',
    );
  });

  test('should return null if file does not exist', async () => {
    const mockedJoin = join as jest.MockedFunction<typeof join>;
    const mockedExistsSync = existsSync as jest.MockedFunction<
      typeof existsSync
    >;
    mockedJoin.mockReturnValue('missing-file');
    mockedExistsSync.mockReturnValue(false);

    await expect(readFileAsynchronously('missing.txt')).resolves.toBeNull();
  });

  test('should return file content if file exists', async () => {
    const mockedJoin = join as jest.MockedFunction<typeof join>;
    const mockedExistsSync = existsSync as jest.MockedFunction<
      typeof existsSync
    >;
    const mockedReadFile = readFile as jest.MockedFunction<typeof readFile>;
    mockedJoin.mockReturnValue('existing-file');
    mockedExistsSync.mockReturnValue(true);
    mockedReadFile.mockResolvedValue(Buffer.from('hello from mock'));

    await expect(readFileAsynchronously('existing.txt')).resolves.toBe(
      'hello from mock',
    );
    expect(mockedReadFile).toHaveBeenCalledWith('existing-file');
  });
});
