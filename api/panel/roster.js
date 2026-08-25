import { ensureSchema, sql } from './_lib/db.js';
import { handlePreflight } from './_lib/cors.js';

// Public, minimal: just names + ids, so the report form can offer a
// "who are you" picker without exposing contact info or requiring login.
export default async function handler(req, res) {
  if (handlePreflight(req, res)) return;
  if (req.method !== 'GET') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  try {
    await ensureSchema();
    const { slug } = req.query;
    if (!slug) {
      res.status(400).json({ error: 'slug is required' });
      return;
    }

    const teamResult = await sql`SELECT id, name FROM panel_teams WHERE slug = ${slug}`;
    const team = teamResult.rows[0];
    if (!team) {
      res.status(404).json({ error: 'No team found at that URL' });
      return;
    }

    const members = await sql`
      SELECT id, name FROM panel_members WHERE team_id = ${team.id} AND status = 'active' ORDER BY name ASC;
    `;
    res.status(200).json({ team: team.name, members: members.rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
