import { useLanguage } from "../i18n/LanguageContext";
import { site } from "../content/site";
import { RichText } from "../components/RichText";

export function EducationPage() {
  const { locale, resolve, t, linkUrl } = useLanguage();

  const items = [...site.education].sort((a, b) => b.years.localeCompare(a.years));

  return (
    <div className="space-y-10">
      <h1 className="text-2xl font-semibold text-cobalt">{t("education")}</h1>

      <ol className="relative border-l-2 border-parchment ml-3 space-y-10">
        {items.map((item) => {
          const url = linkUrl(item.id);
          return (
            <li key={item.id} className="ml-6">
              <span
                aria-hidden="true"
                className="absolute -left-[9px] mt-2 h-4 w-4 rounded-full border-2 border-persimmon bg-ivory"
              />
              <p className="text-sm font-medium text-persimmon tabular-nums">
                {item.years}
                {item.expected && (
                  <span className="ml-2 rounded bg-parchment/50 px-2 py-0.5 text-xs text-charcoal/80">
                    {t("expected")}
                  </span>
                )}
              </p>
              <h2 className="mt-1 text-lg font-semibold text-cobalt">
                {url ? (
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-2 hover:text-persimmon focus-visible:outline focus-visible:outline-2 focus-visible:outline-persimmon rounded"
                  >
                    {resolve(item.name)}
                  </a>
                ) : (
                  resolve(item.name)
                )}
              </h2>
              {item.degree && (
                <p className="mt-1 text-charcoal/85">{resolve(item.degree)}</p>
              )}
              <p className="mt-2 leading-relaxed text-charcoal/90">
                <RichText text={item.description[locale]} />
              </p>
            </li>
          );
        })}
      </ol>

      <section aria-label={t("courses")}>
        <h2 className="text-xl font-semibold text-cobalt mb-4">{t("courses")}</h2>
        <ul className="flex flex-wrap gap-2">
          {site.courses.map((course) => (
            <li
              key={course.en}
              className="rounded-full border border-parchment bg-white/60 px-4 py-1.5 text-sm text-charcoal"
            >
              {course[locale]}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
