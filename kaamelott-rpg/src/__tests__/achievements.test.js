import { checkAchievements, ACHIEVEMENTS } from "../achievements";

const baseStats = {
  graalTrouve: false, bossVaincu: false, combatsGagnes: 0,
  cervoisesBues: 0, finIvre: false, romances: 0, grandAmour: false,
  graalDetruit: false, dragueGuenievre: false, objetsMax: 0,
  scenesVisitees: 0, enigmeMerlin: false, lacheteMax: 0,
  cuisine: false, newGamePlus: false,
};

describe("checkAchievements", () => {
  test("aucun succès avec stats vierges", () => {
    expect(checkAchievements(baseStats)).toHaveLength(0);
  });

  test("succès Graal quand graalTrouve=true", () => {
    const stats = { ...baseStats, graalTrouve: true };
    const ids = checkAchievements(stats).map(a => a.id);
    expect(ids).toContain("graal");
  });

  test("succès Pacifiste nécessite graalTrouve ET 0 combat", () => {
    const withGraal = checkAchievements({ ...baseStats, graalTrouve: true }).map(a => a.id);
    expect(withGraal).toContain("pacifiste");

    const withCombat = checkAchievements({ ...baseStats, graalTrouve: true, combatsGagnes: 1 }).map(a => a.id);
    expect(withCombat).not.toContain("pacifiste");
  });

  test("succès La Brute avec 4 combats", () => {
    const ids = checkAchievements({ ...baseStats, combatsGagnes: 4 }).map(a => a.id);
    expect(ids).toContain("guerrier");
  });

  test("succès Explorateur avec 20 scènes", () => {
    const ids = checkAchievements({ ...baseStats, scenesVisitees: 20 }).map(a => a.id);
    expect(ids).toContain("explorateur");
  });

  test("ACHIEVEMENTS contient au moins 15 entrées", () => {
    expect(ACHIEVEMENTS.length).toBeGreaterThanOrEqual(15);
  });
});
