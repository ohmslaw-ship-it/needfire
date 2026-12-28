import Link from "next/link";
import {
  getCaseStudyShotAvailability,
  readCaseStudyMarkdown,
} from "@/lib/caseStudyAssets";
import { enrichCaseStudyMarkdown } from "@/lib/enrichCaseStudyMarkdown";
import { CaseStudyFade } from "./CaseStudyFade";
import { CaseStudyMarkdown } from "./CaseStudyMarkdown";
import { ScrollArea } from "./ScrollArea";
import { NeedfireWordmark } from "./NeedfireWordmark";
import { Sheet } from "./Sheet";

export function CaseStudyScreen() {
  const availability = getCaseStudyShotAvailability();
  const source = enrichCaseStudyMarkdown(readCaseStudyMarkdown(), availability);

  return (
    <div className="nf-case-study-shell relative isolate flex h-dvh max-h-dvh w-full flex-col overflow-hidden">
      <Sheet showSidebar={false}>
        <main className="nf-main-canvas flex min-h-0 min-w-0 flex-col overflow-hidden">
          <header className="shrink-0 border-b border-[var(--hair)] px-[var(--nf-pad-x)] py-5">
            <div className="mx-auto flex w-full max-w-[720px] items-center justify-between gap-6">
              <NeedfireWordmark size={20} className="shrink-0" />
              <Link href="/" className="nf-view-all">
                Open the app
              </Link>
            </div>
          </header>
          <ScrollArea className="min-h-0 flex-1">
            <div className="px-[var(--nf-pad-x)] py-10 pb-[var(--nf-pad-bottom)]">
              <CaseStudyFade>
                <div className="nf-case-study-panel mx-auto w-full max-w-[720px] px-8 py-10 sm:px-10">
                  <CaseStudyMarkdown
                    source={source}
                    availability={availability}
                  />
                </div>
              </CaseStudyFade>
            </div>
          </ScrollArea>
        </main>
      </Sheet>
    </div>
  );
}