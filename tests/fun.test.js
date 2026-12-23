import { expect, test } from "@jest/globals";

import { isAbcd } from "../src/fun.js";
import { removePunctuation } from "../src/helpers/index.js";

//#region isAbcd
//test input
const hasABCDInputList = [
  "a b c d",
  "ah bah d'accord x)",
];

const hasNotABCDInputList = [
  "a b c",
  "a b d c",
  "ah bah d'accord\nsupaire\nje retiens",
  "ah bah d'accord\nsupaire\n je retiens",
  "De rien Sancho !"
];

//tests
test.each(hasABCDInputList)("is ABCD behaviour", (abcd) => {
  const toTest = removePunctuation(abcd);
  try {
    expect(isAbcd(toTest)).toBe(true);
  } catch (e) {
    console.log([abcd, toTest]);
    throw e;
  };
});

test.each(hasNotABCDInputList)("is not ABCD behaviour", (abcd) => {
  const toTest = removePunctuation(abcd);
  try {
    expect(isAbcd(toTest)).toBe(false);
  } catch (e) {
    console.log([abcd, toTest]);
    throw e;
  };
});

//#endregion

