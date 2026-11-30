export interface RetryOptions {
  /** Retries AFTER the first attempt: retries = 2 means up to 3 attempts. */
  retries: number;
  delayMs: number;
}

const sleep = (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

export async function retry<T>(
  fn: () => Promise<T>,
  { retries, delayMs }: RetryOptions,
): Promise<T> {
  let attempt = 0;
  for (;;) {
    try {
      return await fn();
    } catch (error) {
      if (attempt >= retries) throw error;
      attempt++;
      await sleep(delayMs);
    }
  }
}