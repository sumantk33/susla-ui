interface CachePropTypes {
  capacity: number;

  ttl: number;
}

class Cache<K, V> {
  private capacity: number;
  private ttl: number;
  private data: Map<K, { value: V; timestamp: number }>;

  /**
   * Creates an instance of Cache.
   *
   * @param {CachePropTypes} options - The cache configuration.
   * @param {number} options.capacity - The maximum number of items the cache can hold.
   * @param {number} options.ttl - The time-to-live (TTL) for cached items in seconds.
   */
  constructor({ capacity, ttl }: CachePropTypes) {
    this.capacity = capacity;
    this.data = new Map<K, { value: V; timestamp: number }>();
    this.ttl = ttl * 1000;
  }

  /**
   * Checks if a cached value has expired.
   *
   * @param {{ timestamp: number }} param - The cache entry timestamp.
   * @returns {boolean} `true` if the value has expired, otherwise `false`.
   */
  private isCachedValueExpired({ timestamp }: { timestamp: number }): boolean {
    return Date.now() - timestamp > this.ttl;
  }

  /**
   * Adds a new key-value pair to the cache.
   * If the cache exceeds its capacity, the oldest entry is removed.
   *
   * @param {K} key - The key to store the value under.
   * @param {V} value - The value to store in the cache.
   */
  public set(key: K, value: V): void {
    if (this.data.size >= this.capacity) {
      const oldestKey = this.data.keys().next().value; // Remove the oldest entry in the cache
      if (oldestKey !== undefined) {
        this.data.delete(oldestKey);
      }
    }
    this.data.set(key, { value, timestamp: Date.now() });
  }

  /**
   * Retrieves a value from the cache.
   * If the value has expired, it is removed from the cache.
   *
   * @param {K} key - The key of the cached item.
   * @returns {V | undefined} The cached value if found and valid, otherwise `undefined`.
   */
  public get(key: K): V | undefined {
    const cachedEntry = this.data.get(key);
    if (!cachedEntry) return undefined;

    if (this.isCachedValueExpired(cachedEntry)) {
      this.data.delete(key);
      return undefined;
    }

    return cachedEntry.value;
  }

  /**
   * Checks if a key exists in the cache and is not expired.
   *
   * @param {K} key - The key to check.
   * @returns {boolean} `true` if the key exists and has not expired, otherwise `false`.
   */
  public has(key: K): boolean {
    return this.get(key) !== undefined;
  }

  /**
   * Clears all entries from the cache.
   */
  public invalidate(): void {
    this.data.clear();
  }
}

const apiCache = new Cache<string, string>({ capacity: 50, ttl: 60 * 5 }); // 5 mins ttl

const generateApiCacheKey = (url: string): string => url;

export { apiCache, generateApiCacheKey };
