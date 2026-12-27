import { workProjects } from "@/content/projects";
import { ArtPageHeading } from "@/components/work/art-page-heading";
import { WorkCollection } from "@/components/work/work-collection";
import { PageShell } from "@/components/site/site-shell";
import { PageInquiry } from "@/components/interior/page-inquiry";
import { jsonLd, pageMetadata, siteOrigin } from "@/lib/seo";

export const metadata = pageMetadata("Selected work", "Explore websites, e-commerce, brand identities and custom web platforms by independent design engineer Askold Makrikov.", "/work");

export default function WorkPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: "Selected work by Askold Makrikov",
        url: `${siteOrigin}/work`,
        mainEntity: {
          "@type": "ItemList",
          itemListElement: workProjects.map((project, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: project.title,
            url: `${siteOrigin}/work/${project.slug}`,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteOrigin },
          { "@type": "ListItem", position: 2, name: "Work", item: `${siteOrigin}/work` },
        ],
      },
    ],
  };
  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      <ArtPageHeading kind="work" />
      <WorkCollection projects={workProjects} />
      <PageInquiry />
    </PageShell>
  );
}
