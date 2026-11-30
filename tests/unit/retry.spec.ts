import { test, expect } from '@playwright/test';
import { retry } from '../../src/utils/retry';

// Builds a function that fails `failTimes` times and then returns `value`.
function makeFlaky<T>(failTimes: number, value: T) {
  let calls = 0;
  const fn = async (): Promise<T> => {
    calls++;
    if (calls <= failTimes) throw new Error(`fail #${calls}`);
    return value;
  };
  return { fn, calls: () => calls };
}

test('succeeds on the first attempt without retrying', async () => {
  const flaky = makeFlaky(0, 'ok');

  await expect(retry(flaky.fn, { retries: 2, delayMs: 0 })).resolves.toBe('ok');
  expect(flaky.calls()).toBe(1);
});

test('succeeds after two failures', async () => {
  const flaky = makeFlaky(2, 'ok');

  await expect(retry(flaky.fn, { retries: 2, delayMs: 0 })).resolves.toBe('ok');
  expect(flaky.calls()).toBe(3);
});

test('throws the last error once retries are exhausted', async () => {
  const flaky = makeFlaky(Infinity, 'never');

  await expect(retry(flaky.fn, { retries: 2, delayMs: 0 })).rejects.toThrow('fail #3');
  expect(flaky.calls()).toBe(3);
});

test('does not retry when retries is 0', async () => {
  const flaky = makeFlaky(Infinity, 'never');

  await expect(retry(flaky.fn, { retries: 0, delayMs: 0 })).rejects.toThrow('fail #1');
  expect(flaky.calls()).toBe(1);
});