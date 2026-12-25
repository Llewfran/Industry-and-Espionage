/* Industry & Espionage — the private relay (a Cloudflare Worker).
   Passes sealed messages between the Port clock, the Devices and the Chairman's device.
   It cannot read them: every message is encrypted in shared/link.js before it is sent.

   POST /c/<channel>            send one message (?keep=0: do not keep it for late joiners)
   GET  /c/<channel>/ws         listen (WebSocket); ?since=<seconds> replays recent messages, ?after=<id> resumes
   GET  /health                 is it running?

   Only pages on the sites in ALLOWED_ORIGINS (wrangler.jsonc) may use it. */
import { DurableObject } from 'cloudflare:workers';

const KEEP_MS = 15*60*1000;          // messages are kept 15 minutes, for a Device that joins late or reconnects
const KEEP_MAX = 500;                // and never more than this many per channel
const MAX_BYTES = 256*1024;
const MAX_LISTENERS = 60;

export default {
  async fetch(req, env) {
    const u = new URL(req.url), origin = req.headers.get('Origin') || '';
    if (u.pathname === '/health' || u.pathname === '/')
      return Response.json({ ok: true, name: 'Industry & Espionage relay', version: 1 }, { headers: { 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'no-store' } });
    const allowed = (env.ALLOWED_ORIGINS || '').split(',').map(s => s.trim()).filter(Boolean);
    if (!allowed.includes(origin)) return new Response('This site may not use the relay.', { status: 403, headers: { 'Access-Control-Allow-Origin': '*' } });
    const cors = { 'Access-Control-Allow-Origin': origin, 'Vary': 'Origin', 'Cache-Control': 'no-store' };
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: { ...cors, 'Access-Control-Allow-Methods': 'GET, POST', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400' } });
    const m = u.pathname.match(/^\/c\/([A-Za-z0-9_-]{8,64})(\/ws)?$/);
    if (!m) return new Response('Not found', { status: 404, headers: cors });
    const room = env.CHANNEL.get(env.CHANNEL.idFromName(m[1]));
    if (m[2]) {
      if (req.headers.get('Upgrade') !== 'websocket') return new Response('Expected a WebSocket', { status: 426, headers: cors });
      return room.fetch(req);
    }
    if (req.method !== 'POST') return new Response('Use POST', { status: 405, headers: cors });
    if (+(req.headers.get('Content-Length') || 0) > MAX_BYTES) return new Response('Too large', { status: 413, headers: cors });
    const body = await req.text();
    if (!body || body.length > MAX_BYTES) return new Response('Empty or too large', { status: 413, headers: cors });
    const id = await room.publish(body, u.searchParams.get('keep') !== '0');
    return Response.json({ ok: true, id }, { headers: cors });
  }
};

export class Channel extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    // answered by Cloudflare itself, without waking the channel
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping', 'pong'));
    ctx.storage.sql.exec('CREATE TABLE IF NOT EXISTS m (id INTEGER PRIMARY KEY AUTOINCREMENT, at INTEGER NOT NULL, body TEXT NOT NULL)');
  }
  async publish(body, keep) {
    const sql = this.ctx.storage.sql, now = Date.now(); let id = 0;
    if (keep) {
      id = sql.exec('INSERT INTO m (at, body) VALUES (?, ?) RETURNING id', now, body).one().id;
      if (id % 50 === 0) sql.exec('DELETE FROM m WHERE id <= ?', id - KEEP_MAX);
      if (await this.ctx.storage.getAlarm() === null) await this.ctx.storage.setAlarm(now + KEEP_MS);
    }
    const out = JSON.stringify({ id, body });
    for (const ws of this.ctx.getWebSockets()) { try { ws.send(out); } catch (e) {} }
    return id;
  }
  async fetch(req) {
    if (this.ctx.getWebSockets().length >= MAX_LISTENERS) return new Response('Channel full', { status: 503 });
    const q = new URL(req.url).searchParams, after = parseInt(q.get('after'), 10), since = Math.min(KEEP_MS, Math.max(0, (parseInt(q.get('since'), 10) || 0)*1000));
    const [client, server] = Object.values(new WebSocketPair());
    this.ctx.acceptWebSocket(server);
    const cut = Date.now() - (after >= 0 ? KEEP_MS : since);
    for (const r of this.ctx.storage.sql.exec('SELECT id, body FROM m WHERE at >= ? AND id > ? ORDER BY id', cut, after >= 0 ? after : 0)) server.send(JSON.stringify({ id: r.id, body: r.body }));
    return new Response(null, { status: 101, webSocket: client });
  }
  webSocketMessage() {}              // Devices send with POST, so that each send is confirmed
  webSocketClose(ws, code) { try { ws.close(code === 1005 || code === 1006 ? 1000 : code); } catch (e) {} }
  webSocketError() {}
  async alarm() {                    // clear away what is old; nothing stays behind after the evening
    const sql = this.ctx.storage.sql; sql.exec('DELETE FROM m WHERE at < ?', Date.now() - KEEP_MS);
    if (sql.exec('SELECT COUNT(*) AS n FROM m').one().n) await this.ctx.storage.setAlarm(Date.now() + KEEP_MS);
  }
}
