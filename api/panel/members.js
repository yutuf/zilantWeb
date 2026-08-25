import { ensureSchema, sql } from './_lib/db.js';
import { requireTeamAuth } from './_lib/auth.js';
import { handlePreflight } from './_lib/cors.js';

export default async function handler(req, res) {
  if (handlePreflight(req, res)) return;

  try {
    await ensureSchema();
    const auth = requireTeamAuth(req);
    if (!auth) {
      res.status(401).json({ error: 'Not authenticated' });
      return;
    }

    if (req.method === 'GET') {
      const result = await sql`
        SELECT
          m.id, m.name, m.contact, m.department, m.status, m.created_at,
          COALESCE(SUM(CASE WHEN t.status = 'done' THEN t.points ELSE 0 END), 0) AS points,
          COUNT(CASE WHEN t.status = 'done' THEN 1 END) AS tasks_done
        FROM panel_members m
        LEFT JOIN panel_tasks t ON t.assigned_to = m.id
        WHERE m.team_id = ${auth.teamId}
        GROUP BY m.id
        ORDER BY points DESC, m.created_at ASC;
      `;
      res.status(200).json(result.rows);
      return;
    }

    if (req.method === 'PATCH') {
      const { id, department, status } = req.body || {};
      if (!id) {
        res.status(400).json({ error: 'id is required' });
        return;
      }
      const member = await sql`SELECT id FROM panel_members WHERE id = ${id} AND team_id = ${auth.teamId};`;
      if (member.rows.length === 0) {
        res.status(404).json({ error: 'Member not found' });
        return;
      }

      if (department !== undefined) {
        await sql`UPDATE panel_members SET department = ${department} WHERE id = ${id};`;
      }
      if (status !== undefined) {
        await sql`UPDATE panel_members SET status = ${status} WHERE id = ${id};`;
      }
      res.status(200).json({ ok: true });
      return;
    }

    res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
