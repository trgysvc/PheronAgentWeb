import { notFound } from "next/navigation";
import type { Metadata } from "next";
import LegalClient from "../../legal/LegalClient";
import { isLegalLanguage, legalMetadata, legalStaticParams, renderLegalDocument } from "../../../lib/legal";

interface PageProps {
  params: Promise<{ lang: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return legalStaticParams();
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  return isLegalLanguage(lang) ? legalMetadata("data-use", lang) : {};
}

export default async function DataUsePage({ params }: PageProps) {
  const { lang } = await params;
  if (!isLegalLanguage(lang)) notFound();
  const htmlContent = await renderLegalDocument("data-use", lang);
  return <LegalClient htmlContent={htmlContent} />;
}
