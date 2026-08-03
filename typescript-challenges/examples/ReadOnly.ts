type MyReadonly = any;
let j: Readonly<{ s: number }> = {
  s: 1,
};
j = {
  s: 5,
};
