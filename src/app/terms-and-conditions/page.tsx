
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Gavel, Info } from "lucide-react";
import StaticPageLayout from "@/components/layouts/StaticPageLayout";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Read the Note Keeper terms and conditions, including information about local storage, acceptable use, intellectual property, and service availability.",
};

const sections = [
  { id: "acceptance", title: "1. Acceptance of Terms" },
  { id: "local-data", title: "2. Your Notes & Local Storage" },
  { id: "acceptable-use", title: "3. Acceptable Use" },
  { id: "intellectual-property", title: "4. Intellectual Property" },
  { id: "availability", title: "5. Service Updates & Limits" },
  { id: "contact", title: "6. Questions & Contact" },
];

export default function TermsPage() {
  return (
    <StaticPageLayout>
      {/* Page heading */}
      <section className="border-b border-border bg-muted/30 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-[var(--note-lavender)] px-4 py-2 text-sm font-semibold text-foreground">
            <Gavel className="h-4 w-4" />
            Legal &amp; Usage
          </div>

          <h1 className="font-[var(--font-heading)] text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Terms &amp; Conditions
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
            Plain-language guidelines for using Note Keeper, keeping your
            local workspace safe, and understanding how our service operates.
          </p>

          <p className="mt-5 text-xs font-medium tracking-wide text-muted-foreground">
            Effective Date: December 29, 2026
          </p>
        </div>
      </section>

      {/* Terms content */}
      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Table of contents */}
          <aside className="h-fit space-y-6 lg:sticky lg:top-24 lg:col-span-4">
            <div className="rounded-2xl border border-border bg-card p-6">
              <h2 className="font-semibold text-foreground">On this page</h2>

              <nav aria-label="Terms sections" className="mt-5 space-y-3">
                {sections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="block text-sm leading-6 text-muted-foreground transition-colors hover:text-primary"
                  >
                    {section.title}
                  </a>
                ))}
              </nav>
            </div>

            <div className="flex flex-col gap-2 rounded-2xl border border-border bg-[var(--note-blue)] p-6">
              <span className="text-sm font-semibold text-foreground">
                Need clarification?
              </span>
              <Link
                href="/contact"
                className="text-sm font-semibold text-primary hover:underline"
              >
                Contact our team
              </Link>
            </div>
          </aside>

          {/* Main content */}
          <div className="flex flex-col gap-6 lg:col-span-8">
            <div className="flex items-start gap-4 rounded-2xl border border-border bg-[var(--note-blue)] p-5 sm:p-6">
              <Info className="mt-1 h-5 w-5 shrink-0 text-primary" />

              <div>
                <h2 className="font-semibold text-foreground">
                  Quick Summary
                </h2>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">
                  You own every note you write in Note Keeper. Initial
                  workspace data is stored locally in your browser, and
                  clearing browser storage will remove unsaved notes unless
                  you export them first.
                </p>
              </div>
            </div>

            <article
              id="acceptance"
              className="scroll-mt-24 rounded-2xl border border-border bg-card p-6 sm:p-8"
            >
              <h2 className="text-xl font-semibold text-foreground">
                1. Acceptance of Terms
              </h2>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">
                By accessing or using the Note Keeper web application, you
                agree to be bound by these Terms &amp; Conditions. If you are
                using Note Keeper on behalf of a team or organization, you
                confirm that you have authority to accept these terms on
                their behalf.
              </p>
            </article>

            <article
              id="local-data"
              className="scroll-mt-24 rounded-2xl border border-border bg-card p-6 sm:p-8"
            >
              <h2 className="text-xl font-semibold text-foreground">
                2. Your Notes &amp; Local Storage
              </h2>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">
                All titles, checklists, reminders, and color tags you create
                remain your property. Note Keeper uses browser local storage
                for fast, offline-friendly persistence. Because data lives on
                your device, clearing your browser cache or resetting
                workspace storage in Settings permanently deletes local
                notes.
              </p>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Notes moved to Trash remain recoverable for 30 days before
                permanent deletion, unless you choose to empty Trash earlier.
              </p>
            </article>

            <article
              id="acceptable-use"
              className="scroll-mt-24 rounded-2xl border border-border bg-card p-6 sm:p-8"
            >
              <h2 className="text-xl font-semibold text-foreground">
                3. Acceptable Use
              </h2>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">
                You agree to use Note Keeper responsibly and in compliance
                with applicable laws. You may not attempt to disrupt the
                application, reverse-engineer proprietary service endpoints,
                or use automated scripts to overload shared infrastructure.
              </p>
            </article>

            <article
              id="intellectual-property"
              className="scroll-mt-24 rounded-2xl border border-border bg-card p-6 sm:p-8"
            >
              <h2 className="text-xl font-semibold text-foreground">
                4. Intellectual Property
              </h2>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">
                The Note Keeper name, neon-glass document icon, interface
                layout, and design system tokens are protected by copyright
                and trademark laws. You retain full rights to all personal
                or business content you author inside the workspace.
              </p>
            </article>

            <article
              id="availability"
              className="scroll-mt-24 rounded-2xl border border-border bg-card p-6 sm:p-8"
            >
              <h2 className="text-xl font-semibold text-foreground">
                5. Service Updates &amp; Limits
              </h2>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">
                We continually refine Note Keeper to improve readability,
                keyboard navigation, and performance. Features may be
                updated or retired over time, and we provide the application
                on an &quot;as available&quot; basis without warranties of
                uninterrupted uptime.
              </p>
            </article>

            <article
              id="contact"
              className="scroll-mt-24 rounded-2xl border border-border bg-card p-6 sm:p-8"
            >
              <h2 className="text-xl font-semibold text-foreground">
                6. Questions &amp; Contact
              </h2>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">
                If you have questions about these Terms &amp; Conditions or
                how Note Keeper handles workspace preferences, reach out via
                our Contact Us page.
              </p>

              <Link
                href="/contact"
                className="mt-6 inline-flex items-center gap-2 rounded-xl border border-border bg-[var(--note-lavender)] px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-[var(--note-pink)]"
              >
                Contact Support <ArrowRight className="h-4 w-4" />
              </Link>
            </article>
          </div>
        </div>
      </section>
    </StaticPageLayout>
  );
}
