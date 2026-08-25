import { sql } from '@vercel/postgres';

let schemaReady = false;

export async function ensureSchema() {
  if (schemaReady) return;

  await sql`
    CREATE TABLE IF NOT EXISTS panel_teams (
      id SERIAL PRIMARY KEY,
      slug TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      password_hash TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT now()
    );
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS panel_applications (
      id SERIAL PRIMARY KEY,
      team_id INTEGER REFERENCES panel_teams(id) ON DELETE CASCADE,
      name TEXT NOT NULL,
      grade TEXT,
      contact TEXT,
      why TEXT,
      experience TEXT,
      availability TEXT,
      status TEXT DEFAULT 'pending',
      created_at TIMESTAMP DEFAULT now()
    );
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS panel_members (
      id SERIAL PRIMARY KEY,
      team_id INTEGER REFERENCES panel_teams(id) ON DELETE CASCADE,
      application_id INTEGER REFERENCES panel_applications(id),
      name TEXT NOT NULL,
      contact TEXT,
      department TEXT DEFAULT 'unassigned',
      status TEXT DEFAULT 'active',
      created_at TIMESTAMP DEFAULT now()
    );
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS panel_tasks (
      id SERIAL PRIMARY KEY,
      team_id INTEGER REFERENCES panel_teams(id) ON DELETE CASCADE,
      title TEXT NOT NULL,
      description TEXT,
      department TEXT DEFAULT 'unassigned',
      points INTEGER DEFAULT 10,
      assigned_to INTEGER REFERENCES panel_members(id),
      status TEXT DEFAULT 'open',
      created_at TIMESTAMP DEFAULT now(),
      completed_at TIMESTAMP
    );
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS panel_reports (
      id SERIAL PRIMARY KEY,
      team_id INTEGER REFERENCES panel_teams(id) ON DELETE CASCADE,
      member_id INTEGER REFERENCES panel_members(id),
      task_id INTEGER REFERENCES panel_tasks(id),
      text TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT now()
    );
  `;

  schemaReady = true;
}

export { sql };
