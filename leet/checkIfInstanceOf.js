/**
 * @param {*} obj
 * @param {*} classFunction
 * @return {boolean}
 */
const isNane = (e) => {
  let isN = false;
  try {
    isN =
      (typeof e !== "string" && e.toString() === "NaN") ||
      isNaN(e) ||
      e === NaN;
  } catch (err) {}
  return isN;
};
var checkIfInstanceOf = function (obj, classFunction) {
  try {
    if (obj instanceof classFunction) return true;
  } catch (err) {
    return false;
  }
  if (typeof obj === "symbol" && classFunction.name === "Object") return true;
  if (typeof obj === "symbol" && classFunction.name === "Symbol") return true;
  if (classFunction?.name === "Number") {
    if (typeof obj === "number") {
      return true;
    }
    if (obj !== NaN && typeof obj !== "symbol" && Number(obj) === NaN)
      return false;
  } else if (
    isNane(obj) &&
    (classFunction?.name === "Number" ||
      classFunction?.name === "Object" ||
      classFunction?.toString() === "NaN")
  ) {
    return true;
  } else if (typeof obj === "number") {
    if (
      classFunction?.name === "Number" ||
      classFunction?.name === "Object" ||
      classFunction?.name === "BigInt"
    ) {
      return true;
    }
    return false;
  } else if (typeof obj === "bigint") {
    if (classFunction?.name === "BigInt" || classFunction?.name === "Object") {
      return true;
    }
    return false;
  } else if (typeof obj === "boolean") {
    if (classFunction?.name === "Boolean" || classFunction?.name === "Object") {
      return true;
    }
    return false;
  } else if (typeof obj === "string") {
    if (classFunction?.name === "String" || classFunction?.name === "Object") {
      return true;
    }
    return false;
  }

  return false;
};

/**
 * checkIfInstanceOf(new Date(), Date); // true
 */
