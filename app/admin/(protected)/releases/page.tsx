import { CatalogueManager } from "@/components/admin/CatalogueManager";
import { deleteRelease, addRelease, reorderRelease, updateRelease } from "@/lib/actions/releases";
import { getReleases } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function AdminReleasesPage() {
  const releases = await getReleases();
  return (
    <CatalogueManager
      heading="Releases"
      noun="release"
      items={releases}
      onAdd={addRelease}
      onUpdate={updateRelease}
      onDelete={deleteRelease}
      onReorder={reorderRelease}
    />
  );
}
