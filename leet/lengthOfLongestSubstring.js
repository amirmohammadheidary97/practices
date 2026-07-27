/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLongestSubstring = function (s) {
  let str = "";
  let idx = 0;
  let tempStr = "";

  for (let i = 0; i < s.length; i++) {
    const str_indexofR = str.split("").indexOf(s[i]);
    const str_isCharRepeated = str_indexofR >= 0;
    const tempStr_indexofR = tempStr.split("").indexOf(s[i]);
    const tempStr_isCharRepeated = tempStr_indexofR >= 0;

    if (idx === i) {
      if (!str_isCharRepeated) {
        str += s[i];
        idx = i + 1;
      } else {
        tempStr = str.substring(str_indexofR + 1, str.length) + s[i];
      }
    } else {
      if (!tempStr_isCharRepeated) {
        tempStr += s[i];
      } else {
        if (tempStr.length > str.length) {
          str = tempStr;
          tempStr = "";
          idx = i + 1;
        } else {
          tempStr =
            tempStr.substring(tempStr_indexofR + 1, tempStr.length) + s[i];
        }
      }
    }

    if (tempStr.length > str.length) {
      str = tempStr;
      tempStr = "";
      idx = i + 1;
    }
  }

  return str.length;
};
