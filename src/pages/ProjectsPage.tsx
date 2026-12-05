import { useLanguage } from "../i18n/LanguageContext";
import { site } from "../content/site";

export function ProjectsPage() {
  const { locale, resolve, t } = useLanguage();

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-semibold text-cobalt">{t("projects")}</h1>
      <div className="grid gap-6 sm:grid-cols-2">
        {site.projects.map((project) => {
          const isLinkedIn = project.url.includes("linkedin.com");
          return (
            <article
              key={project.id}
              className="flex flex-col overflow-hidden rounded-lg border border-parchment bg-white/60"
            >
              <img
                src={project.image}
                alt={resolve(project.title)}
                loading="lazy"
                className="h-48 w-full object-contain bg-white p-3"
              />
              <div className="flex flex-1 flex-col gap-3 p-5">
                <h2 className="text-lg font-semibold text-cobalt">
                  {resolve(project.title)}
                </h2>
                <p className="flex-1 text-sm leading-relaxed text-charcoal/90">
                  {project.description[locale]}
                </p>
                <ul className="flex flex-wrap gap-2" aria-label="Technologies">
                  {project.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full bg-parchment/50 px-3 py-0.5 text-xs text-charcoal/80"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-sm font-medium text-cobalt underline underline-offset-2 hover:text-persimmon focus-visible:outline focus-visible:outline-2 focus-visible:outline-persimmon rounded"
                >
                  {isLinkedIn ? t("linkedin") : t("github")}
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
