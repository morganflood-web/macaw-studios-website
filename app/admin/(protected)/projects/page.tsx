import { CatalogueManager } from "@/components/admin/CatalogueManager";
import { addProject, deleteProject, reorderProject, updateProject } from "@/lib/actions/projects";
import { getProjects } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function AdminProjectsPage() {
  const projects = await getProjects();
  return (
    <CatalogueManager
      heading="Projects"
      noun="project"
      items={projects}
      onAdd={addProject}
      onUpdate={updateProject}
      onDelete={deleteProject}
      onReorder={reorderProject}
    />
  );
}
