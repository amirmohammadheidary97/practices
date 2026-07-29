/**
 * @param {number} rowsCount
 * @param {number} colsCount
 * @return {Array<Array<number>>}
 */
Array.prototype.snail = function (rowsCount, colsCount) {
  const total = rowsCount * colsCount;
  const matrix = [];
  if (total !== this.length) return [];
  let down = true;
  for (let index = 0; index < total; index++) {
    const element = this[index];
    const colIdx = Math.floor(index / colsCount);

    const rowIdx = Math.ceil(index % rowsCount);
    const reverse = rowsCount - 1 - rowIdx;
    const curr = down === true ? rowIdx : reverse;

    if (!matrix?.[curr]?.length) {
      matrix.push([element]);
    } else {
      matrix[curr].push(element);
    }

    if ((index + 1) % rowsCount === 0) {
      down = !down;
    }
  }
  return matrix;
};

const arr = [19, 10];
console.log(arr.snail(2, 2));
