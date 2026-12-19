import { describe, expect, test } from "@jest/globals";

import { Commons, COMMONS } from "../src/classes/commons.js";



//On teste
describe("Commons", () => {

  // Données de test
  const prodC = { guildId: 1 };
  const testC = { guildId: 2 };
  const sharedC = { shared: 0 };

  const c = new Commons(testC, prodC, sharedC, {
      DarkGreen: 1,
      Red: 2
    }
  );

  test("Singleton exists", () => {
    expect(COMMONS).toBeDefined();
    expect(COMMONS).toBeInstanceOf(Commons);
  });

  test("Correct init", () => {
    expect(c._test).toStrictEqual(testC);
    expect(c._prod).toStrictEqual(prodC);
    expect(c._shared).toStrictEqual(sharedC);
  });

  test("getTest", () => {
    expect(c.getTest()).toStrictEqual(testC);
  });

  test("getProd", () => {
    expect(c.getProd()).toStrictEqual(prodC);
  });

  test("getShared", () => {
    expect(c.getShared()).toStrictEqual(sharedC);
  });

  test("fetchFromGuildId", () => {
    expect(c.fetchFromGuildId(1)).toStrictEqual(prodC);
  });

  test("getList", () => {
    expect(c.getList()).toStrictEqual([testC, prodC]);
  });

  test("getOK", () => {
    expect(c.getOk()).toBe(1)
  });
  
  test("getKO", () => {
    expect(c.getKO()).toBe(2)
  });

  test("fetchFromEnv", () => {
    expect(c.fetchFromEnv()).toStrictEqual(testC); //les tests se font en environnement de test
  })
});
