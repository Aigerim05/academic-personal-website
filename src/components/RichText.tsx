import { Fragment } from "react";
import { useLanguage } from "../i18n/LanguageContext";

type TextPart = string;

interface RichTextProps {
  text: string;
}

/** Renders localized text, resolving "[label](orgKey)" into safe links.
 *  Keys without a verified URL fall back to plain text. */
export function RichText({ text }: RichTextProps) {
  const { localizeLinks, linkUrl } = useLanguage();
  const parts: TextPart[] = localizeLinks(text);
  return (
    <>
      {parts.map((part, index) => {
        if (index % 3 === 0) {
          return <Fragment key={index}>{part}</Fragment>;
        }
        if (index % 3 === 1) {
          const label = part;
          const key = parts[index + 1];
          const url = typeof key === "string" ? linkUrl(key) : null;
          if (url === null) {
            return <Fragment key={index}>{label}</Fragment>;
          }
          return (
            <a
              key={index}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cobalt underline underline-offset-2 hover:text-persimmon transition-colors"
            >
              {label}
            </a>
          );
        }
        // The closing paren captured by the regex; drop it.
        return null;
      })}
    </>
  );
}
