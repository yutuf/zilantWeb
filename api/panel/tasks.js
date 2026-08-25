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
        SELECT t.id, t.title, t.description, t.department, t.points, t.status,
               t.assigned_to, m.name AS assigned_name, t.created_at, t.completed_at
        FROM panel_tasks t
        LEFT JOIN panel_members m ON m.id = t.assigned_to
        WHERE t.team_id = ${auth.teamId}
        ORDER BY t.created_at DESC;
      `;
      res.status(200).json(result.rows);
      return;
    }

    if (req.method === 'POST') {
      const { title, description, department, points, assigned_to } = req.body || {};
      if (!title) {
        res.status(400).json({ error: 'title is required' });
        return;
      }
      const inserted = await sql`
        INSERT INTO panel_tasks (team_id, title, description, department, points, assigned_to)
        VALUES (${auth.teamId}, ${title}, ${description || ''}, ${department || 'unassigned'}, ${points || 10}, ${assigned_to || null})
        RETURNING id;
      `;
      res.status(201).json({ id: inserted.rows[0].id });
      return;
    }

    if (req.method === 'PATCH') {
      const { id, status, assigned_to, department } = req.body || {};
      if (!id) {
        res.status(400).json({ error: 'id is required' });
        return;
      }
      const existing = await sql`SELECT id FROM panel_tasks WHERE id = ${id} AND team_id = ${auth.teamId};`;
      if (existing.rows.length === 0) {
        res.status(404).json({ error: 'Task not found' });
        return;
      }

      if (status !== undefined) {
        if (status === 'done') {
          await sql`UPDATE panel_tasks SET status = ${status}, completed_at = now() WHERE id = ${id};`;
        } else {
          await sql`UPDATE panel_tasks SET status = ${status}, completed_at = NULL WHERE id = ${id};`;
        }
      }
      if (assigned_to !== undefined) {
        await sql`UPDATE panel_tasks SET assigned_to = ${assigned_to || null} WHERE id = ${id};`;
      }
      if (department !== undefined) {
        await sql`UPDATE panel_tasks SET department = ${department} WHERE id = ${id};`;
      }
      res.status(200).json({ ok: true });
      return;
    }

    res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
