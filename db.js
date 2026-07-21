// db.js — Tax Trail API bridge
// All communication with api.php (XAMPP/MySQL) lives here.
// game.js calls DB.* functions; they return resolved promise objects.

const DB = (() => {
  // ── Config ──────────────────────────────────────────────────────────────────
  // api.php lives next to index.html under XAMPP, e.g.
  //   http://localhost/tax-trail/          → http://localhost/tax-trail/api.php
  //   http://localhost/tax-trail/index.html → same
  // file:// cannot call PHP — returns null and saves are skipped.
  const API = (() => {
    const loc = window.location;
    if (loc.protocol === 'file:') return null;
    // Directory of the current page (works with or without trailing slash / index.html)
    let dir = loc.pathname.replace(/\\/g, '/');
    if (!dir.endsWith('/')) {
      // strip filename if present (…/index.html → …/)
      dir = dir.replace(/\/[^/]*\.[^/]+$/, '/');
      if (!dir.endsWith('/')) dir += '/';
    }
    return loc.origin + dir + 'api.php';
  })();

  let _playerId = null;   // set after login/register
  let _username = '';

  // ── Internal fetch helper ────────────────────────────────────────────────────
  async function call(action, payload = {}) {
    if (!API) return { success: false, error: 'No server (file:// mode)', data: {} };
    try {
      const res = await fetch(API, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ action, ...payload }),
      });
      const json = await res.json();
      return json; // { success, data, error }
    } catch (e) {
      return { success: false, error: 'Network error: ' + e.message, data: {} };
    }
  }

  // ── Public API ───────────────────────────────────────────────────────────────

  /** Register a new player. Returns { success, data (player row), error } */
  async function register(username, password) {
    const r = await call('register', { username, password });
    if (r.success) { _playerId = r.data.player_id; _username = username; }
    return r;
  }

  /** Login an existing player. Returns { success, data (player row), error } */
  async function login(username, password) {
    const r = await call('login', { username, password });
    if (r.success) { _playerId = r.data.player_id; _username = username; }
    return r;
  }

  /**
   * Save the current game state S to the database.
   * Call this after every city transition and on game end.
   */
  async function saveState(S) {
    if (!_playerId) return { success: false, error: 'Not logged in', data: {} };
    const roleData = (typeof ROLES !== 'undefined') ? ROLES[S.role] : null;
    return call('save_state', {
      player_id:         _playerId,
      username:          _username,
      role_key:          S.role,
      kwacha:            S.kwacha,
      wellbeing:         S.wellbeing,
      fund:              S.fund,
      debt:              S.debt,
      level:             S.level,
      chapter:           S.chapter,
      city_ev_idx:       S.cityEvIdx,
      current_event_id:  S.currentEventId || null,
      visited_cities:    [...(S.visitedCities || [])],
      badges:            [...new Set([...(S.badges||[]), ...(S.flags||[])])],
      total_tax_paid:    S.totalTaxPaid || 0,
      game_completed:    S.gameCompleted ? 1 : 0,
      final_fund:        S.gameCompleted ? S.fund : null,
      resources:         S.resources,
      res_labels:        roleData ? roleData.resLabels : {},
    });
  }

  /**
   * Log a single event choice.
   * Call this inside handleChoice() after applying outcomes.
   */
  async function logEvent(S, ev, ch, city) {
    if (!_playerId) return { success: false, error: 'Not logged in', data: {} };
    const o = ch.out;
    return call('log_event', {
      player_id:    _playerId,
      city:         city,
      event_title:  ev.title,
      choice_key:   ch.key,
      fund_delta:   o.fund   || 0,
      kwacha_delta: o.kwacha || 0,
      good_choice:  o.good   ? 1 : 0,
    });
  }

  /**
   * Fetch the top-10 leaderboard.
   * Returns array of { name, score, role, chapter, completed }
   */
  async function leaderboard() {
    const r = await call('leaderboard');
    if (r.success && r.data && r.data.leaderboard) return r.data.leaderboard;
    return [];
  }

  /** Quick connectivity check — returns true if api.php is reachable */
  async function ping() {
    const r = await call('ping');
    return r.success === true;
  }

  /** Expose the stored player_id (null if guest) */
  function getPlayerId() { return _playerId; }

  /** Debug / UI: current API URL (null if file://) */
  function getApiUrl() { return API; }

  return { register, login, saveState, logEvent, leaderboard, ping, getPlayerId, getApiUrl };
})();
