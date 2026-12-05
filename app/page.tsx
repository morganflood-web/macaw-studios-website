import { ContactBlock, Landing, ProjectsBlock, ReleasesBlock } from "@/components/Sections";
import { SiteFrame } from "@/components/SiteFrame";
import { getContacts, getProjects, getReleases } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [releases, projects, contacts] = await Promise.all([
    getReleases(),
    getProjects(),
    getContacts(),
  ]);

  return (
    <SiteFrame current="home">
      <Landing />
      <ReleasesBlock items={releases} />
      <ProjectsBlock items={projects} />
      <ContactBlock contacts={contacts} />
    </SiteFrame>
  );
}
