import axios from 'axios';

jest.mock('lodash', () => ({
  ...jest.requireActual<typeof import('lodash')>('lodash'),
  throttle: jest.fn((fn) => fn),
}));

jest.mock('axios', () => ({
  __esModule: true,
  default: {
    create: jest.fn(),
  },
}));

import { throttledGetDataFromApi } from './index';

describe('throttledGetDataFromApi', () => {
  const getMock = jest.fn();
  const mockedAxios = axios as jest.Mocked<typeof axios>;

  beforeEach(() => {
    getMock.mockReset();
    mockedAxios.create.mockReturnValue({
      get: getMock,
    } as never);
  });

  test('should create instance with provided base url', async () => {
    getMock.mockResolvedValue({ data: { ok: true } });

    await throttledGetDataFromApi('/posts');

    expect(mockedAxios.create).toHaveBeenCalledWith({
      baseURL: 'https://jsonplaceholder.typicode.com',
    });
  });

  test('should perform request to correct provided url', async () => {
    getMock.mockResolvedValue({ data: { ok: true } });

    await throttledGetDataFromApi('/comments/1');

    expect(getMock).toHaveBeenCalledWith('/comments/1');
  });

  test('should return response data', async () => {
    getMock.mockResolvedValue({ data: { id: 1, title: 'post' } });

    await expect(throttledGetDataFromApi('/posts/1')).resolves.toEqual({
      id: 1,
      title: 'post',
    });
  });
});
