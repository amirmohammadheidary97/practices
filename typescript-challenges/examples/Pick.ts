// Equivalent of Pick utitlty type

import { Equal, Expect } from "../lib";

//  wrong
type MyPick<T, K> = {
  [k in keyof T & K]: T[k];
};

// true
type MyPick2<T, K extends keyof T> = {
  [key in K]: T[key];
};
/* _____________ Test Cases _____________ */
const obj: MyPick<Todo, "title" | "completed" | "invalid"> = {
  completed: true,
  title: "sdf",
};
type cases = [
  Expect<Equal<Expected1, MyPick<Todo, "title">>>,
  Expect<Equal<Expected2, MyPick<Todo, "title" | "completed">>>,
  Expect<Equal<Expected2, MyPick<Todo, "title" | "completed">>>,
  MyPick<Todo, "title" | "completed" | "invalid">,
  Expect<Equal<Expected1, MyPick2<Todo, "title">>>,
  Expect<Equal<Expected2, MyPick2<Todo, "title" | "completed">>>,
  Expect<Equal<Expected2, MyPick2<Todo, "title" | "completed">>>,
  MyPick2<Todo, "title" | "completed" | "invalid">
];

interface Todo {
  title: string;
  description: string;
  completed: boolean;
}

interface Expected1 {
  title: string;
}

interface Expected2 {
  title: string;
  completed: boolean;
}
