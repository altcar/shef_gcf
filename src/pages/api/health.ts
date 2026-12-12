import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { getDb } from '../../lib/db';
import { json, logError } from '../../lib/http';

export const prerender = false;

/** Uptime probe: confirms the Worker is live and D1 is reachable. */
export const GET: APIRoute = async () => {
  const started = Date.now();
  try {
    await getDb(env).prepare('SELECT 1').first();
    return json({ ok: true, service: 'gcf', db: 'up', latencyMs: Date.now() - started });
  } catch (error) {
    logError('health', error);
    return json({ ok: false, service: 'gcf', db: 'down' }, 503);
  }
};
