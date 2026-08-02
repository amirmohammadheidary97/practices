/**
 * @param {Array} arr
 * @param {number} depth
 * @return {Array}
 */

let depth2 = 0;
var flatter = (arr, dp) => {
  depth2++;
  return arr.reduce((accu, x) => {
    if (Array.isArray(x)) {
      if (depth2 >= dp) accu = accu.concat(x);
      else {
        const fa = flatter(x, dp);
        console.log(fa);

        accu.concat(fa);
      }
    } else {
      console.log(x);

      accu.push(x);
    }
    return accu;
  }, []);
};

console.log(flatter([2, [3, [4]]], 3));

var flat = function (arr, n, depth = 0) {
  console.log(depth);

  if (n == 0) return arr;
  return arr.flatMap((x) => {
    if (!Array.isArray(x)) return x;
    if (depth < n) {
      let newDepth = depth;
      console.log(n - depth);
      console.log(depth);
      return flat(x, n - depth, depth);
    } else return x;
  });
};

const a = flat(
  [
    [1, 45, 44, [6, [[88, [99]], 77]]],
    2,
    [3, 4],
    [[5], [6], [[7], [8, [9, [5]]]]],
  ],
  3,
);
console.log(a);
