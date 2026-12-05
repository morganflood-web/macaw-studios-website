import { sql } from "@vercel/postgres";
import content from "../CONTENT.json";

export async function setupDb() {
  await sql`
    CREATE TABLE IF NOT EXISTS releases (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      href TEXT NOT NULL,
      image_url TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS projects (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      href TEXT NOT NULL,
      image_url TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS contacts (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0
    )
  `;

  const releasesCount = await sql`SELECT COUNT(*)::int AS count FROM releases`;
  if (Number(releasesCount.rows[0]?.count) === 0) {
    for (const release of content.releases) {
      await sql`
        INSERT INTO releases (id, title, href, image_url, sort_order)
        VALUES (
          ${`release-${release.sortOrder}`},
          ${release.title},
          ${release.href},
          ${release.image},
          ${release.sortOrder}
        )
        ON CONFLICT (id) DO NOTHING
      `;
    }
  }

  const projectsCount = await sql`SELECT COUNT(*)::int AS count FROM projects`;
  if (Number(projectsCount.rows[0]?.count) === 0) {
    for (const project of content.projects) {
      await sql`
        INSERT INTO projects (id, title, href, image_url, sort_order)
        VALUES (
          ${`project-${project.sortOrder}`},
          ${project.title},
          ${project.href},
          ${project.image},
          ${project.sortOrder}
        )
        ON CONFLICT (id) DO NOTHING
      `;
    }
  }

  const contactsCount = await sql`SELECT COUNT(*)::int AS count FROM contacts`;
  if (Number(contactsCount.rows[0]?.count) === 0) {
    for (const [index, contact] of content.contacts.entries()) {
      const sortOrder = index + 1;
      await sql`
        INSERT INTO contacts (id, name, email, sort_order)
        VALUES (
          ${`contact-${sortOrder}`},
          ${contact.name},
          ${contact.email},
          ${sortOrder}
        )
        ON CONFLICT (id) DO NOTHING
      `;
    }
  }

  const [releases, projects, contacts] = await Promise.all([
    sql`SELECT COUNT(*)::int AS count FROM releases`,
    sql`SELECT COUNT(*)::int AS count FROM projects`,
    sql`SELECT COUNT(*)::int AS count FROM contacts`,
  ]);

  return {
    releases: Number(releases.rows[0]?.count ?? 0),
    projects: Number(projects.rows[0]?.count ?? 0),
    contacts: Number(contacts.rows[0]?.count ?? 0),
  };
}
