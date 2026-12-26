import { ImageResponse } from "next/og";
import { getProject, projects } from "@/content/projects";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map(project => ({ slug: project.slug }));
}

export default async function ProjectOpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);

  const title = project?.title ?? "Selected Work";
  const meta = project ? [project.year, project.industry].filter(Boolean).join(" · ") : "Portfolio Case Study";
  const summary = project?.summary ?? "Independent design engineering by Askold Makrikov.";
  const role = project?.role ?? "Independent design engineering";
  const stack = project?.stack?.slice(0, 4).join(" · ") ?? "";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#000000",
          color: "#f2efe7",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "68px 76px",
          borderTop: "6px solid #f0c332",
          fontFamily: "serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 22,
            letterSpacing: "0.06em",
            fontFamily: "sans-serif",
          }}
        >
          <span style={{ color: "#f2efe7", fontWeight: 600 }}>ASKOLD.ME</span>
          <span style={{ color: "#b4b0a6", letterSpacing: "0.02em" }}>{meta}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24, maxWidth: "960px" }}>
          <div style={{ fontSize: 104, lineHeight: 0.96, letterSpacing: "-0.03em", color: "#f2efe7" }}>{title}</div>
          <div
            style={{
              fontSize: 28,
              lineHeight: 1.4,
              color: "#d4d0c7",
              fontFamily: "sans-serif",
              maxWidth: "880px",
            }}
          >
            {summary.length > 175 ? `${summary.slice(0, 172).trimEnd()}...` : summary}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingTop: 28,
            borderTop: "1px solid rgba(242, 239, 231, 0.16)",
            fontFamily: "sans-serif",
            fontSize: 21,
          }}
        >
          <span style={{ color: "#f0c332" }}>{role}</span>
          {stack ? <span style={{ color: "#b4b0a6" }}>{stack}</span> : null}
        </div>
      </div>
    ),
    size,
  );
}
