import type { ReactNode } from "react";
import { PageHero } from "./ui";

export const LEGAL_UPDATED = "30 November 2026";

export function LegalPage({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} text={intro}>
        <p className="mt-4 text-sm text-muted">Last updated: {LEGAL_UPDATED}</p>
      </PageHero>
      <article className="container-x prose-legal max-w-3xl py-14">{children}</article>
    </>
  );
}
