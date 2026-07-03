import { calculerNiveau, xpProchainNiveau, XP_PAR_NIVEAU } from "../Leveling";

describe("calculerNiveau", () => {
  test("niveau 1 à 0 XP", () => {
    expect(calculerNiveau(0)).toBe(1);
  });

  test("niveau 2 à exactement 100 XP", () => {
    expect(calculerNiveau(100)).toBe(2);
  });

  test("niveau 3 à 250 XP", () => {
    expect(calculerNiveau(250)).toBe(3);
  });

  test("niveau max (6) à 1000+ XP", () => {
    expect(calculerNiveau(1000)).toBe(6);
    expect(calculerNiveau(9999)).toBe(6);
  });

  test("niveau 2 juste avant le seuil (99 XP)", () => {
    expect(calculerNiveau(99)).toBe(1);
  });
});

describe("xpProchainNiveau", () => {
  test("renvoie max:true au niveau max", () => {
    const result = xpProchainNiveau(1000);
    expect(result.max).toBe(true);
  });

  test("renvoie la bonne progression au niveau 1", () => {
    const result = xpProchainNiveau(50);
    expect(result.actuel).toBe(50);
    expect(result.requis).toBe(XP_PAR_NIVEAU[1] - XP_PAR_NIVEAU[0]);
    expect(result.max).toBe(false);
  });

  test("actuel repart à 0 quand on monte de niveau", () => {
    const result = xpProchainNiveau(100);
    expect(result.actuel).toBe(0);
  });
});
