import { ArrowRight, ArrowUpRight, Terminal } from "lucide-react";
import type { Locale } from "@/config/locale";
import { iconTokens } from "@/config/icons";
import { projectsContent } from "@/features/projects/project-content";
import type { ProjectEntry } from "@/lib/content";
import { Media } from "@/components/ui/Media";
import { DidaPreview } from "./DidaPreview";
import { ClipperPreview } from "./ClipperPreview";
import { ProductDemo } from "./ProductDemo";
export function ProjectsPage({
  locale,
  projects,
}: {
  locale: Locale;
  projects: ProjectEntry[];
}) {
  const t = projectsContent[locale];
  return (
    <>
      <main
        id="main-content"
        data-width="feature"
        className="site-container projects-page"
      >
        <header
          className="projects-heading"
          data-language-block="projects-intro"
        >
          <h1 className="page-title text-page font-semibold" lang="en">
            <span className="title-highlight">{t.title}</span>
          </h1>
        </header>

        <ol className="project-chapters">
          {projects.map(({ id, data }, index) => (
            <li key={id} data-language-block={`project-${id}`}>
              <article
                className={`project-chapter ${!data.demo ? "project-chapter-static" : ""}`}
                aria-labelledby={`project-${id}-title`}
              >
                <div className="project-info">
                  <span className="project-number" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="project-identity">
                    {data.logo ? (
                      <Media
                        src={data.logo}
                        alt=""
                        width={48}
                        className="project-logo"
                      />
                    ) : (
                      <span
                        className="project-logo-placeholder"
                        aria-hidden="true"
                      >
                        <Terminal
                          size={24}
                          strokeWidth={iconTokens.strokeWidth}
                        />
                      </span>
                    )}
                    <h2
                      id={`project-${id}-title`}
                      className="text-section font-semibold"
                    >
                      {data.title}
                    </h2>
                  </div>
                  <p className="project-summary">
                    {locale === "zh" ? data.summary : data.summaryEn}
                  </p>
                  {data.stack.length > 0 && (
                    <ul
                      className="project-stack"
                      aria-label={locale === "zh" ? "技术栈" : "Tech stack"}
                    >
                      {data.stack.map((item) => (
                        <li key={item} className="project-stack-item">
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="project-actions">
                    <project-links className="project-links">
                      {data.url && (
                        <a
                          href={data.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-link"
                        >
                          <span className="project-link-label">
                            {(locale === "zh"
                              ? data.linkLabel
                              : data.linkLabelEn) ?? t.visit}
                          </span>
                          <ArrowRight
                            size={iconTokens.size.small}
                            strokeWidth={iconTokens.strokeWidth}
                          />
                        </a>
                      )}
                      {data.repository && (
                        <a
                          href={data.repository}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={
                            data.url ? "project-source" : "project-link"
                          }
                          aria-label={`${data.title} · ${t.source}`}
                        >
                          <span className="project-link-label">GitHub</span>
                          <ArrowUpRight
                            size={iconTokens.size.small}
                            strokeWidth={iconTokens.strokeWidth}
                          />
                        </a>
                      )}
                    </project-links>
                  </div>
                </div>
                {data.demo === "dida" && <DidaPreview locale={locale} />}
                {data.demo === "clipper" && (
                  <ClipperPreview locale={locale} title={data.title} />
                )}
                {data.demo &&
                  data.demo !== "dida" &&
                  data.demo !== "clipper" && (
                    <ProductDemo demo={data.demo} locale={locale} />
                  )}
              </article>
            </li>
          ))}
        </ol>
        {!projects.length && <p>{t.empty}</p>}
      </main>
    </>
  );
}
