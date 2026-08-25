import { ensureSchema, sql } from './_lib/db.js';
import { requireTeamAuth } from './_lib/auth.js';
import { handlePreflight } from './_lib/cors.js';

export default async function handler(req, res) {
  if (handlePreflight(req, res)) return;

  try {
    await ensureSchema();

    if (req.method === 'POST') {
      const { slug, member_id, text, task_id } = req.body || {};
      if (!slug || !member_id || !text) {
        res.status(400).json({ error: 'slug, member_id, and text are required' });
        return;
      }
      const teamResult = await sql`SELECT id FROM panel_teams WHERE slug = ${slug}`;
      const team = teamResult.rows[0];
      if (!team) {
        res.status(404).json({ error: 'No team found at that URL' });
        return;
      }

      const memberResult = await sql`
        SELECT id FROM panel_members WHERE id = ${member_id} AND team_id = ${team.id};
      `;
      if (memberResult.rows.length === 0) {
        res.status(404).json({ error: 'Member not found on this team' });
        return;
      }

      await sql`
        INSERT INTO panel_reports (team_id, member_id, task_id, text)
        VALUES (${team.id}, ${member_id}, ${task_id || null}, ${text});
      `;
      res.status(201).json({ ok: true });
      return;
    }

    if (req.method === 'GET') {
      const auth = requireTeamAuth(req);
      if (!auth) {
        res.status(401).json({ error: 'Not authenticated' });
        return;
      }

      const result = await sql`
        SELECT r.id, r.text, r.created_at, m.name AS member_name, t.title AS task_title
        FROM panel_reports r
        JOIN panel_members m ON m.id = r.member_id
        LEFT JOIN panel_tasks t ON t.id = r.task_id
        WHERE r.team_id = ${auth.teamId}
        ORDER BY r.created_at DESC
        LIMIT 200;
      `;
      res.status(200).json(result.rows);
      return;
    }

    res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
