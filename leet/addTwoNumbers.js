/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} l1
 * @param {ListNode} l2
 * @return {ListNode}
 */

const nodesToStr = (ll) => {
  let str = "";
  let t = ll;
  while (t) {
    str += t.val.toString();
    t = t.next;
  }
  console.log(str);
  return str;
};

const setLastNext = (node, val) => {
  if (!node?.next) node.next = val;
  else setLastNext(node.next, val);
};

const strToNodes = (str) => {
  const list = str.split("");
  const node = { val: undefined, next: null };
  node.val = Number(list[list.length - 1]);
  for (let i = list.length - 2; i >= 0; i--) {
    setLastNext(node, { val: Number(list[i]), next: null });
  }
  console.log(node);
  return node;
};

function reverseString(str) {
  let reversed = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  return reversed;
}

var addTwoNumbers = function (l1, l2) {
  const str1 = BigInt(reverseString(nodesToStr(l1)));
  const str2 = BigInt(reverseString(nodesToStr(l2)));
  const sum = (str1 + str2).toString();
  console.log(sum);
  console.log(sum.split(""));
  const node = strToNodes(sum);
  return node;
};
