/**
 * @param {Function} fn
 * @return {Function}
 */
function memoize(fn) {
  const results = new Map();
  return function (...args) {
    const key = JSON.stringify(args);
    if (results.has(key)) {
      return results.get(key);
    }
    const value = fn(...args);
    results.set(key, value);
    return value;
  };
}
