import fs from "fs";
import path from "path";
import type { Metadata } from "next";
import { LANGUAGES } from "../i18n";
import { parseMarkdown } from "../utils/markdown";
import { SITE_URL, markdownDescription, markdownTitle } from "./seo";

const CONTENT_DIR = path.join(process.cwd(), "src/content");

/** Legal pages, each served per language at /<name>/<lang> (e.g. /privacy/tr). */
export const LEGAL_DOCUMENTS = ["privacy", "terms", "refund", "data-use"] as const;
export type LegalDocument = (typeof LEGAL_DOCUMENTS)[number];

export const LEGAL_LANGUAGES: string[] = LANGUAGES.map((l) => l.code);

export function isLegalLanguage(lang: string): boolean {
  return LEGAL_LANGUAGES.includes(lang);
}

/**
 * Markdown of a legal document in one language. `<name>.md` is the English original and
 * `<name>.<lang>.md` its translation; a missing translation falls back to English.
 */
function legalMarkdown(name: LegalDocument, lang: string): string {
  const translated = path.join(CONTENT_DIR, `${name}.${lang}.md`);
  const file = lang !== "en" && fs.existsSync(translated) ? translated : path.join(CONTENT_DIR, `${name}.md`);
  return fs.readFileSync(file, "utf8");
}

export async function renderLegalDocument(name: LegalDocument, lang: string): Promise<string> {
  return parseMarkdown(legalMarkdown(name, lang));
}

export function legalStaticParams(): { lang: string }[] {
  return LEGAL_LANGUAGES.map((lang) => ({ lang }));
}

/** Title and description from the document itself; canonical is this language's URL, with hreflang alternates. */
export function legalMetadata(name: LegalDocument, lang: string): Metadata {
  const md = legalMarkdown(name, lang);
  const title = `${markdownTitle(md) ?? name} | Pheron Agent`;
  const description = markdownDescription(md) ?? undefined;
  const url = `${SITE_URL}/${name}/${lang}`;
  const languages: Record<string, string> = { "x-default": `${SITE_URL}/${name}/en` };
  for (const code of LEGAL_LANGUAGES) languages[code] = `${SITE_URL}/${name}/${code}`;
  return {
    title,
    description,
    alternates: { canonical: url, languages },
    openGraph: { title, description, type: "website", url },
  };
}
