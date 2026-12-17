import { describe, expect, test } from "@jest/globals";

import { Personality, PERSONALITY } from "../src/classes/personality.js";

describe("Personality", () => {
  test("Singleton exists", () => {
    expect(PERSONALITY).toBeDefined();
    expect(PERSONALITY).toBeInstanceOf(Personality);
  });

  const personalities = ["nom", "fun"];
  const perso = {commands: "commande", spotify: "spotify"}
  const p = new Personality("nom", "personalité", "annonces", "couleurs", personalities);

  test("Correct init", () => {
    expect(p._name).toBe("nom");
    expect(p._personality).toBe("personalité");
    expect(p._announces).toBe("annonces");
    expect(p._colors).toBe("couleurs");
    expect(p._personalities).toStrictEqual(personalities);
  });

  test("setPersonality", () => {
    p.setPersonality("fun", perso);
    expect(p._name).toBe("fun");
    expect(p._personality).toStrictEqual(perso);
  });

  test("getPersonnality", () => {
    expect(p.getPersonality()).toStrictEqual(perso);
  });

  test("getPersonnalities", () => {
    expect(p.getPersonalities()).toContain("nom");
    expect(p.getPersonalities()).toContain("fun");
  });

  test("getName", () => {
    expect(p.getName()).toBe("fun");
  });

  test("getAnnounces", () => {
    expect(p.getAnnounces()).toBe("annonces");
  });

  test("getColors", () => {
    expect(p.getColors()).toBe("couleurs");
  });
});
