import { useLanguage } from "../i18n/LanguageContext";
import { site } from "../content/site";
import { RichText } from "../components/RichText";
import { formatMonthYear } from "../utils/dateFormat";

export function AboutPage() {
  const { locale, resolve, t } = useLanguage();
  const { profile } = site;

  const latestNews = [...site.news]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5);

  const contactLinkClass =
    "text-cobalt underline underline-offset-2 hover:text-persimmon transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-persimmon rounded";

  return (
    <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_2fr]">
      <section aria-label={t("about")} className="space-y-6">
        <img
          src={profile.photo}
          alt={resolve(profile.name)}
          className="w-full max-w-xs rounded-lg object-cover aspect-[3/4]"
        />
        <div>
          <h1 className="text-2xl font-semibold text-cobalt leading-tight">
            {resolve(profile.name)}
          </h1>
          <p className="mt-2 text-charcoal/85 leading-relaxed">{resolve(profile.title)}</p>
        </div>
        <ul className="space-y-2 text-sm">
          <li>
            <a href={`mailto:${profile.email}`} className={contactLinkClass}>
              {t("email")}: {profile.email}
            </a>
          </li>
          <li>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={contactLinkClass}
            >
              LinkedIn
            </a>
          </li>
          <li>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className={contactLinkClass}
            >
              GitHub
            </a>
          </li>
        </ul>
      </section>

      <section className="space-y-8">
        <div className="space-y-4 leading-relaxed">
          {site.about[locale].map((paragraph, index) => (
            <p key={index}>
              <RichText text={paragraph} />
            </p>
          ))}
        </div>
        <div>
          <h2 className="text-xl font-semibold text-cobalt mb-4">{t("news")}</h2>
          <ul className="space-y-3">
            {latestNews.map((item) => (
              <li key={item.date} className="flex gap-4 text-sm leading-relaxed">
                <span className="shrink-0 font-medium text-persimmon tabular-nums">
                  {formatMonthYear(item.date, locale)}
                </span>
                <span>
                  <RichText text={item.text[locale]} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
