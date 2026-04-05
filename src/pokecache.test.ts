import { describe, expect, test, vi } from 'vitest';
import { Cache } from './pokecache.js';

describe('pokecache add and get', () => {
  const cases = [
    { key: 'https://pokeapi.co/api/v2/location-area/1/', val: { name: 'area-1' } },
    { key: 'https://pokeapi.co/api/v2/location-area/2/', val: { name: 'area-2' } },
    { key: 'https://pokeapi.co/api/v2/location-area/3/', val: { name: 'area-3' } },
  ];

  test.concurrent.each(cases)('adds $key to cache and retrieves it', async ({ key, val }) => {
    const cache = new Cache(5000);
    cache.add(key, val);
    expect(cache.get(key)).toEqual(val);
    cache.stopReapLoop();
  });
});

describe('pokecache reap loop', () => {
  test('reaps items after interval', async () => {
    vi.useFakeTimers();
    
    const interval = 5000;
    const cache = new Cache(interval);
    
    cache.add('test-key', 'test-val');
    
    // Ensure it's in the cache immediately
    expect(cache.get('test-key')).toBe('test-val');

    // Need to advance past the *second* interval tick.
    // At exactly the 1st tick (interval * 1), threshold is T0. The first entry is exactly T0, so it isn't "older" yet!
    vi.advanceTimersByTime(interval * 2);

    // Ensure it was successfully reaped
    expect(cache.get('test-key')).toBeUndefined();

    cache.stopReapLoop();
    vi.restoreAllMocks();
  });
});
