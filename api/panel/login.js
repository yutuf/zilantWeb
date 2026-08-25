import { ensureSchema, sql } from './_lib/db.js';
import { verifyPassword, signToken } from './_lib/auth.js';
import { handlePreflight } from './_lib/cors.js';

export default async function handler(req, res) {
  if (handlePreflight(req, res)) return;
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  try {
    await ensureSchema();
    const { slug, password } = req.body || {};
    if (!slug || !password) {
      res.status(400).json({ error: 'slug and password are required' });
      return;
    }

    const result = await sql`SELECT id, slug, name, password_hash FROM panel_teams WHERE slug = ${slug}`;
    const team = result.rows[0];
    if (!team || !verifyPassword(password, team.password_hash)) {
      res.status(401).json({ error: 'Wrong team URL or password' });
      return;
    }

    const token = signToken({ teamId: team.id, slug: team.slug });
    res.status(200).json({ team: { id: team.id, slug: team.slug, name: team.name }, token });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
