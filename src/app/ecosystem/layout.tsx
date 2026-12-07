import type { Metadata } from "next";
import { pageMetadata } from "../../lib/seo";

export const metadata: Metadata = pageMetadata("/ecosystem", "Native Tool Ecosystem | Pheron Agent", "104 integrated native tools across file management, system automation, web, communication, vision, media, developer and creative workflows.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
