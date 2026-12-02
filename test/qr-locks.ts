import { vi } from 'vitest';

// jsdom does not implement Web Locks. Both test pages share this origin lock.
export function installTestQrLocks(): void {
  let tail = Promise.resolve();
  const locks = {
    request: <T>(_name: string, operation: () => Promise<T>) => {
      const result = tail.then(operation);
      tail = result.then(() => undefined, () => undefined);
      return result;
    },
  };
  vi.stubGlobal('navigator', Object.create(navigator, { locks: { value: locks } }));
}
