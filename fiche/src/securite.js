// Mots de passe de la fiche (PBKDF2), jetons de session et codes de liaison.

const enc = new TextEncoder();

function hex(buf) { return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join(''); }
export function aleatoire(n = 32) { const a = new Uint8Array(n); crypto.getRandomValues(a); return hex(a); }

export async function empreinte(motDePasse, sel) {
  const cle = await crypto.subtle.importKey('raw', enc.encode(motDePasse), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode(sel), iterations: 100000 }, cle, 256);
  return hex(bits);
}

export async function sha256(t) { return hex(await crypto.subtle.digest('SHA-256', enc.encode(t))); }

// Comparaison à temps constant.
export function egal(a, b) {
  a = String(a); b = String(b);
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}

// Code lisible à coller dans le profil : REVELIO-7F3A-91C2
export function codeLiaison() {
  const h = aleatoire(4).toUpperCase();
  return `REVELIO-${h.slice(0, 4)}-${h.slice(4, 8)}`;
}

// Mot de passe temporaire donné par le staff (le membre doit le changer à la première connexion).
export function motDePasseTemporaire() {
  const al = 'abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const a = new Uint32Array(14); crypto.getRandomValues(a);
  return [...a].map((x) => al[x % al.length]).join('');
}
