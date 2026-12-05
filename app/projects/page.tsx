import type { Metadata } from "next";
import { ProjectsBlock } from "@/components/Sections";
import { SiteFrame } from "@/components/SiteFrame";
import { getProjects } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Projects",
};

export default async function ProjectsPage() {
  const projects = await getProjects();
  return (
    <SiteFrame current="projects">
      <ProjectsBlock items={projects} />
    </SiteFrame>
  );
}
