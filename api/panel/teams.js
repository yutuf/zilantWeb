import { ensureSchema, sql } from './_lib/db.js';
import { hashPassword, signToken } from './_lib/auth.js';
import { handlePreflight } from './_lib/cors.js';

function slugify(input) {
  return String(input || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40);
}

export default async function handler(req, res) {
  if (handlePreflight(req, res)) return;
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  try {
    await ensureSchema();
    const { name, password } = req.body || {};
    let { slug } = req.body || {};

    if (!name || !password) {
      res.status(400).json({ error: 'name and password are required' });
      return;
    }
    if (password.length < 6) {
      res.status(400).json({ error: 'Password must be at least 6 characters' });
      return;
    }

    slug = slugify(slug || name);
    if (!slug) {
      res.status(400).json({ error: 'Could not derive a valid team URL from that name' });
      return;
    }

    const existing = await sql`SELECT id FROM panel_teams WHERE slug = ${slug}`;
    if (existing.rows.length > 0) {
      res.status(409).json({ error: 'That team URL is already taken, try a different name' });
      return;
    }

    const passwordHash = hashPassword(password);
    const inserted = await sql`
      INSERT INTO panel_teams (slug, name, password_hash)
      VALUES (${slug}, ${name}, ${passwordHash})
      RETURNING id, slug, name;
    `;
    const team = inserted.rows[0];
    const token = signToken({ teamId: team.id, slug: team.slug });

    res.status(201).json({ team, token });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
