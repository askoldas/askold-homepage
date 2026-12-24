import { workProjects } from "@/content/projects";
import { ArtPageHeading } from "@/components/work/art-page-heading";
import { WorkCollection } from "@/components/work/work-collection";
import { PageShell } from "@/components/site/site-shell";
import { PageInquiry } from "@/components/interior/page-inquiry";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Selected work", "Explore websites, e-commerce, brand identities and creative projects by independent designer and developer Askold Makrikov.", "/work");

export default function WorkPage() {
  return (
    <PageShell>
      <ArtPageHeading kind="work" />
      <WorkCollection projects={workProjects} />
      <PageInquiry />
    </PageShell>
  );
}
