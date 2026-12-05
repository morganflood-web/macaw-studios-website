import type { Metadata } from "next";
import { ReleasesBlock } from "@/components/Sections";
import { SiteFrame } from "@/components/SiteFrame";
import { getReleases } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Releases",
};

export default async function ReleasesPage() {
  const releases = await getReleases();
  return (
    <SiteFrame current="releases">
      <ReleasesBlock items={releases} />
    </SiteFrame>
  );
}
