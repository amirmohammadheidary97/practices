/**
 * @param {Array} arr
 * @param {number} depth
 * @return {Array}
 */

var fastFlat = (arr, n, dp = 0) => {
  return arr.reduce((accu, x) => {
    if (Array.isArray(x)) {
      if (dp >= n) accu.push(x);
      else {
        const newDp = dp + 1;
        const fa = fastFlat(x, n, newDp);
        console.log(accu);

        accu.push(...fa);
      }
    } else {
      accu.push(x);
    }
    return accu;
  }, []);
};

var builtInFlat = function (arr, n, depth = 1) {
  if (n == 0) return arr;
  return arr.flatMap((x) => {
    if (depth >= n || !Array.isArray(x)) return x;
    if (depth < n) {
      let newDepth = depth + 1;
      return flat(x, n, newDepth);
    }
  });
};

const slowFlat = (arr, n, depth = 0) => {
  if (n == 0) return arr;
  let arr2 = [];
  arr.forEach((x) => {
    if (depth >= n || !Array.isArray(x)) {
      arr2.push(x);
    } else {
      const newDepth = depth + 1;
      // const newArr = customFlat(x, n, newDepth);
      arr2.push(...slowFlat(x, n, newDepth));
    }
  });

  return arr2;
};

const a = slowFlat(
  [
    [1, 45, 44, [6, [[88, [99]], 77]]],
    2,
    [3, 4],
    [[5], [6], [[7], [8, [9, [5]]]]],
  ],
  4,
);
console.log(a);
