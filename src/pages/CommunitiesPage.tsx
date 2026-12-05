import { useLanguage } from "../i18n/LanguageContext";
import { site } from "../content/site";

export function CommunitiesPage() {
  const { locale, resolve, t, linkUrl } = useLanguage();

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-semibold text-cobalt">{t("communities")}</h1>
      <ul className="space-y-8">
        {site.communities.map((community) => {
          const url = linkUrl(community.id);
          return (
            <li
              key={community.id}
              className="flex flex-col gap-5 sm:flex-row sm:items-start rounded-lg border border-parchment bg-white/60 p-5"
            >
              <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded bg-white">
                <img
                  src={community.logo}
                  alt={community.name}
                  loading="lazy"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <div className="space-y-2">
                <h2 className="text-lg font-semibold text-cobalt">
                  {url ? (
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-2 hover:text-persimmon focus-visible:outline focus-visible:outline-2 focus-visible:outline-persimmon rounded"
                    >
                      {community.name}
                    </a>
                  ) : (
                    community.name
                  )}
                </h2>
                <p className="text-sm font-medium text-persimmon">
                  {resolve(community.role)}
                </p>
                <p className="text-sm leading-relaxed text-charcoal/90">
                  {community.description[locale]}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
