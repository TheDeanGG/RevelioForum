// Imitation minimale de l'API D1 au-dessus de node:sqlite, pour les tests.
import { DatabaseSync } from 'node:sqlite';

class Stmt {
  constructor(db, sql, args = []) { this.db = db; this.sql = sql; this.args = args; }
  bind(...args) { return new Stmt(this.db, this.sql, args); }
  _s() { return this.db.prepare(this.sql); }
  async first() { const r = this._s().get(...this.args); return r ? { ...r } : null; }
  async all() { return { results: this._s().all(...this.args).map((r) => ({ ...r })) }; }
  async run() { const r = this._s().run(...this.args); return { meta: { changes: Number(r.changes) } }; }
  _runSync() { const r = this._s().run(...this.args); return { meta: { changes: Number(r.changes) } }; }
}

export function d1() {
  const db = new DatabaseSync(':memory:');
  return {
    prepare: (sql) => new Stmt(db, sql),
    async batch(stmts) {
      db.exec('BEGIN');
      try { const out = stmts.map((s) => s._runSync()); db.exec('COMMIT'); return out; }
      catch (e) { db.exec('ROLLBACK'); throw e; }
    },
  };
}
