import {
  getBankAccount,
  InsufficientFundsError,
  SynchronizationFailedError,
  TransferFailedError,
} from '.';
import { random } from 'lodash';

jest.mock('lodash', () => ({
  ...jest.requireActual<typeof import('lodash')>('lodash'),
  random: jest.fn(),
}));

describe('BankAccount', () => {
  test('should create account with initial balance', () => {
    expect(getBankAccount(100).getBalance()).toBe(100);
  });

  test('should throw InsufficientFundsError error when withdrawing more than balance', () => {
    const account = getBankAccount(100);

    expect(() => account.withdraw(150)).toThrow(InsufficientFundsError);
    expect(account.getBalance()).toBe(100);
  });

  test('should throw error when transferring more than balance', () => {
    const source = getBankAccount(100);
    const target = getBankAccount(50);

    expect(() => source.transfer(150, target)).toThrow(InsufficientFundsError);
    expect(source.getBalance()).toBe(100);
    expect(target.getBalance()).toBe(50);
  });

  test('should throw error when transferring to the same account', () => {
    const account = getBankAccount(100);

    expect(() => account.transfer(10, account)).toThrow(TransferFailedError);
    expect(account.getBalance()).toBe(100);
  });

  test('should deposit money', () => {
    const account = getBankAccount(100);

    expect(account.deposit(40)).toBe(account);
    expect(account.getBalance()).toBe(140);
  });

  test('should withdraw money', () => {
    const account = getBankAccount(100);

    expect(account.withdraw(40)).toBe(account);
    expect(account.getBalance()).toBe(60);
  });

  test('should transfer money', () => {
    const source = getBankAccount(100);
    const target = getBankAccount(30);

    expect(source.transfer(40, target)).toBe(source);
    expect(source.getBalance()).toBe(60);
    expect(target.getBalance()).toBe(70);
  });

  test('fetchBalance should return number in case if request did not failed', async () => {
    const mockedRandom = random as jest.MockedFunction<typeof random>;
    mockedRandom.mockReturnValueOnce(64).mockReturnValueOnce(1);

    const account = getBankAccount(0);

    await expect(account.fetchBalance()).resolves.toBe(64);
    expect(mockedRandom).toHaveBeenNthCalledWith(1, 0, 100, false);
    expect(mockedRandom).toHaveBeenNthCalledWith(2, 0, 1, false);
  });

  test('should set new balance if fetchBalance returned number', async () => {
    const account = getBankAccount(10);
    const fetchBalanceMock = jest
      .spyOn(account, 'fetchBalance')
      .mockResolvedValue(77);

    await account.synchronizeBalance();

    expect(fetchBalanceMock).toHaveBeenCalledTimes(1);
    expect(account.getBalance()).toBe(77);
  });

  test('should throw SynchronizationFailedError if fetchBalance returned null', async () => {
    const account = getBankAccount(10);
    const fetchBalanceMock = jest
      .spyOn(account, 'fetchBalance')
      .mockResolvedValue(null);

    await expect(account.synchronizeBalance()).rejects.toThrow(
      SynchronizationFailedError,
    );
    expect(fetchBalanceMock).toHaveBeenCalledTimes(1);
    expect(account.getBalance()).toBe(10);
  });
});
