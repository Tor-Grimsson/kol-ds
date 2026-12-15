import { mediaClient } from './fixture';

const PREFS_KEY = 'kol-media:prefs';

export const getSession = () => mediaClient.session().then((s) => s.signedIn);

export const signIn = (password) => mediaClient.signIn(password).then((s) => s.signedIn).catch(() => false);

export const signOut = () => mediaClient.signOut();

export const loadPrefs = async () => {
  try { return JSON.parse(localStorage.getItem(PREFS_KEY)) || {}; } catch { return {}; }
};

export const savePref = async (key, value) => {
  try { localStorage.setItem(PREFS_KEY, JSON.stringify({ ...(await loadPrefs()), [key]: value })); } catch {   }
};
