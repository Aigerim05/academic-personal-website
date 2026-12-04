import { useLanguage } from "../i18n/LanguageContext";
import { site } from "../content/site";
import { RichText } from "../components/RichText";

export function ResearchPage() {
  const { locale, t } = useLanguage();

  return (
    <div className="max-w-3xl space-y-10">
      <h1 className="text-2xl font-semibold text-cobalt">{t("research")}</h1>
      {site.research.map((section) => (
        <section key={section.title.en} className="space-y-3">
          <h2 className="text-xl font-semibold text-cobalt">
            {section.title[locale]}
          </h2>
          <p className="leading-relaxed text-charcoal/90">
            <RichText text={section.text[locale]} />
          </p>
        </section>
      ))}
    </div>
  );
}
