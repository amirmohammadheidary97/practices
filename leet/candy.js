import { ratings } from "./candy.data.js";

/**
 * @param {number[]} ratings
 * @return {number}
 */

const iterateOver = (ratings, candies, reviews, revSp) => {
  const min = reviews?.[0] ?? 0;
  const max = ratings.length - 1;
  //   console.log(min, max);

  for (let idx = min - 1; idx <= max; idx++) {
    const rate = ratings[idx];

    const prevNei = ratings[idx - 1];
    const nextNei = ratings[idx + 1];
    if (prevNei > rate && candies[idx - 1] <= candies[idx]) {
      candies[idx - 1] = candies[idx] + 1;
    } else if (rate > prevNei) {
      if (candies[idx] <= candies[idx - 1]) {
        candies[idx] = candies[idx - 1] + 1;
      }
    } else if (rate > nextNei) {
      if (candies[idx] <= candies[idx + 1]) {
        candies[idx] = candies[idx + 1] + 1;
      }
      if (prevNei > rate && candies[idx - 1] <= candies[idx]) {
        if (!reviews.includes(idx))
          if (reviews[0] > idx) {
            reviews.unshift(idx);
          } else reviews.push(idx);
      } else {
        const idxx = reviews.findIndex((r) => r == idx);
        if (idxx >= 0) revSp(idxx, 1);
      }
    }
    if (prevNei > rate && candies[idx - 1] <= candies[idx]) {
      candies[idx - 1] = candies[idx] + 1;
    }
  }
};

var candy = function (ratings) {
  const candies = ratings.map(() => 1);
  let reviews = [];
  let minIndex = 0;
  const revSp = (m, n) => reviews.splice(m, n);
  iterateOver(ratings, candies, reviews, revSp);
  //   reviews = reviews.sort((a, b) => a - b);

  while (reviews.length > 0) {
    iterateOver(ratings, candies, reviews, revSp);
    // reviews = reviews.sort((a, b) => a - b);
  }

  return candies.reduce((acc, p) => acc + p);
};

const mu = candy(ratings);
console.log(mu);
