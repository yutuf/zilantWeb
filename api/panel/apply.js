import { ensureSchema, sql } from './_lib/db.js';
import { handlePreflight } from './_lib/cors.js';

export default async function handler(req, res) {
  if (handlePreflight(req, res)) return;

  try {
    await ensureSchema();

    if (req.method === 'GET') {
      // Public: confirm a team exists for this slug, return its display name only.
      const { slug } = req.query;
      if (!slug) {
        res.status(400).json({ error: 'slug is required' });
        return;
      }
      const result = await sql`SELECT name FROM panel_teams WHERE slug = ${slug}`;
      if (result.rows.length === 0) {
        res.status(404).json({ error: 'No team found at that URL' });
        return;
      }
      res.status(200).json({ name: result.rows[0].name });
      return;
    }

    if (req.method === 'POST') {
      const { slug, name, grade, contact, why, experience, availability } = req.body || {};
      if (!slug || !name || !contact) {
        res.status(400).json({ error: 'slug, name, and contact are required' });
        return;
      }
      const teamResult = await sql`SELECT id FROM panel_teams WHERE slug = ${slug}`;
      const team = teamResult.rows[0];
      if (!team) {
        res.status(404).json({ error: 'No team found at that URL' });
        return;
      }

      await sql`
        INSERT INTO panel_applications (team_id, name, grade, contact, why, experience, availability)
        VALUES (${team.id}, ${name}, ${grade || ''}, ${contact}, ${why || ''}, ${experience || ''}, ${availability || ''});
      `;
      res.status(201).json({ ok: true });
      return;
    }

    res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
