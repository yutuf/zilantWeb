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
        SELECT id, name, grade, contact, why, experience, availability, status, created_at
        FROM panel_applications WHERE team_id = ${auth.teamId} ORDER BY created_at DESC;
      `;
      res.status(200).json(result.rows);
      return;
    }

    if (req.method === 'PATCH') {
      const { id, status } = req.body || {};
      if (!id || !['pending', 'accepted', 'rejected'].includes(status)) {
        res.status(400).json({ error: 'id and a valid status are required' });
        return;
      }

      const appResult = await sql`
        SELECT * FROM panel_applications WHERE id = ${id} AND team_id = ${auth.teamId};
      `;
      const application = appResult.rows[0];
      if (!application) {
        res.status(404).json({ error: 'Application not found' });
        return;
      }

      await sql`UPDATE panel_applications SET status = ${status} WHERE id = ${id};`;

      if (status === 'accepted') {
        const already = await sql`SELECT id FROM panel_members WHERE application_id = ${id};`;
        if (already.rows.length === 0) {
          await sql`
            INSERT INTO panel_members (team_id, application_id, name, contact)
            VALUES (${auth.teamId}, ${id}, ${application.name}, ${application.contact});
          `;
        }
      }

      res.status(200).json({ ok: true });
      return;
    }

    res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
