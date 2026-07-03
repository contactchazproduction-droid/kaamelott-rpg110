// ============================================================
//  COMPTEUR GLOBAL + MUR DES HÉROS — "Camelot, c'est nul."
// ============================================================
// Ce module gère deux choses :
//   1. Un compteur global d'aventuriers ayant fini le jeu
//   2. Un "mur des héros" : les dernières fins postées par les joueurs
//
// MODE ACTUEL : "local" → tout est stocké dans le navigateur (localStorage).
//   Ça marche tout de suite pour tester le rendu, mais ce n'est PAS partagé
//   entre les joueurs (chacun voit son propre compteur).
//
// POUR ACTIVER LE MODE GLOBAL (partagé entre tous via Supabase) :
//   1. Mettre MODE = "supabase" ci-dessous
//   2. Renseigner SUPABASE_URL et SUPABASE_KEY (Charli les fournira)
//   Le reste du code est déjà prêt, rien d'autre à changer.
// ============================================================

const MODE = "supabase"; // "local" (test) ou "supabase" (global partagé)

const SUPABASE_URL = "https://ykagkebohreddxipyvjp.supabase.co";  // ← à remplir : https://xxxxx.supabase.co
const SUPABASE_KEY = "sb_publishable_qREkSnTS7N0P0o9YK53dnw_AtoevUuz";  // ← à remplir : la clé "anon public"

// ---- Implémentation LOCALE (test, par navigateur) ----
const local = {
  async getCount() {
    return parseInt(localStorage.getItem("camelot_global_count") || "0", 10);
  },
  async addHero(hero) {
    const count = (await this.getCount()) + 1;
    localStorage.setItem("camelot_global_count", String(count));
    const heroes = await this.getHeroes();
    const updated = [{ ...hero, ts: Date.now() }, ...heroes].slice(0, 20);
    localStorage.setItem("camelot_heroes", JSON.stringify(updated));
    return count;
  },
  async getHeroes() {
    try { return JSON.parse(localStorage.getItem("camelot_heroes") || "[]"); }
    catch { return []; }
  },
};

// ---- Implémentation SUPABASE (global partagé) ----
const supabase = {
  async _fetch(path, opts = {}) {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
      ...opts,
      headers: {
        "apikey": SUPABASE_KEY,
        "Authorization": `Bearer ${SUPABASE_KEY}`,
        "Content-Type": "application/json",
        "Prefer": "return=representation",
        ...(opts.headers || {}),
      },
    });
    if (!res.ok) throw new Error("Supabase error " + res.status);
    return res.json();
  },
  // On stocke chaque fin comme une ligne dans la table "heros".
  // Le compteur = nombre de lignes.
  async addHero(hero) {
    await this._fetch("heros", {
      method: "POST",
      body: JSON.stringify({
        nom: hero.nom,
        classe: hero.classe,
        titre: hero.titre,
        moral: hero.moral,
        romance: hero.romance,
      }),
    });
    return this.getCount();
  },
  async getCount() {
    // Récupère le nombre total de lignes via l'en-tête Content-Range
    const res = await fetch(`${SUPABASE_URL}/rest/v1/heros?select=id`, {
      method: "GET",
      headers: {
        "apikey": SUPABASE_KEY,
        "Authorization": `Bearer ${SUPABASE_KEY}`,
        "Range-Unit": "items",
        "Range": "0-0",
        "Prefer": "count=exact",
      },
    });
    const range = res.headers.get("content-range");
    // Format attendu : "0-0/123" → on prend le nombre après le "/"
    if (range && range.includes("/")) {
      const total = range.split("/")[1];
      if (total && total !== "*") return parseInt(total, 10);
    }
    // Repli : on compte les lignes récupérées
    try { const data = await res.json(); return Array.isArray(data) ? data.length : 0; }
    catch { return 0; }
  },
  async getHeroes() {
    return this._fetch("heros?select=*&order=created_at.desc&limit=20");
  },
};

const backend = MODE === "supabase" ? supabase : local;

export async function getGlobalCount() {
  try { return await backend.getCount(); } catch (e) { return null; }
}

export async function addHeroToWall(hero) {
  try { return await backend.addHero(hero); } catch (e) { return null; }
}

export async function getHeroesWall() {
  try { return await backend.getHeroes(); } catch (e) { return []; }
}

export function isLocalMode() { return MODE === "local"; }
