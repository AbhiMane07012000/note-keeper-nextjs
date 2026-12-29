
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Zap,
  Palette,
  ShieldCheck,
  MonitorSmartphone,
} from "lucide-react";
import StaticPageLayout from "@/components/layouts/StaticPageLayout";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover the story and principles behind Note Keeper, a calmer home for your everyday thoughts and ideas.",
};

const principles = [
  {
    title: "Speed before ceremony",
    description:
      "Capture a title, a quick paragraph, and a color tag right from the top of your board—no mandatory templates or setup wizards.",
    icon: Zap,
    color: "bg-[var(--note-yellow)]",
  },
  {
    title: "Color with restraint",
    description:
      "Five soft pastel card surfaces give visual grouping at a glance while preserving high-contrast dark charcoal readability.",
    icon: Palette,
    color: "bg-[var(--note-pink)]",
  },
  {
    title: "Local-first peace of mind",
    description:
      "Your drafts stay responsive in local storage, backed by Archive and a 30-day Trash window so nothing is lost by accident.",
    icon: ShieldCheck,
    color: "bg-[var(--note-mint)]",
  },
  {
    title: "Consistent across screens",
    description:
      "Whether you work from a wide desktop monitor or jot down a quick reminder on mobile, the layout adapts cleanly.",
    icon: MonitorSmartphone,
    color: "bg-[var(--note-blue)]",
  },
];

export default function AboutPage() {
  return (
    <StaticPageLayout>
      {/* Our Story */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-[var(--note-lavender)] px-4 py-2 text-sm font-semibold text-foreground">
              <BookOpen className="h-4 w-4" />
              Our Story
            </div>

            <h1 className="font-[var(--font-heading)] text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl">
              A calmer home for everyday thoughts.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
              Note Keeper started from a simple frustration: most note apps
              either feel like a crowded spreadsheet or bury quick ideas behind
              nested folders. We wanted a workspace that opens fast, uses color
              thoughtfully, and respects your focus.
            </p>
          </div>

          <div className="relative">
            <div className="absolute -left-5 -top-5 h-28 w-28 rounded-full bg-[var(--note-pink)] blur-2xl" />
            <div className="absolute -bottom-5 -right-5 h-32 w-32 rounded-full bg-[var(--note-blue)] blur-2xl" />

            <div className="relative rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex min-h-36 flex-col justify-between rounded-2xl bg-[var(--note-blue)] p-4">
                  <BookOpen className="h-6 w-6 text-primary" />
                  <span className="font-semibold text-foreground">Ideas</span>
                </div>
                <div className="mt-7 flex min-h-36 flex-col justify-between rounded-2xl bg-[var(--note-pink)] p-4">
                  <Palette className="h-6 w-6 text-primary" />
                  <span className="font-semibold text-foreground">Colors</span>
                </div>
                <div className="flex min-h-36 flex-col justify-between rounded-2xl bg-[var(--note-mint)] p-4">
                  <ShieldCheck className="h-6 w-6 text-primary" />
                  <span className="font-semibold text-foreground">Clarity</span>
                </div>
                <div className="-mt-7 flex min-h-36 flex-col justify-between rounded-2xl bg-[var(--note-lavender)] p-4">
                  <Zap className="h-6 w-6 text-primary" />
                  <span className="font-semibold text-foreground">Focus</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <blockquote className="mt-14 rounded-2xl border border-border bg-[var(--note-lavender)]/60 p-6 sm:p-8">
          <p className="text-lg leading-8 text-foreground sm:text-xl">
            “Great tools feel invisible when you are in flow. Every spacing
            choice, pastel card tint, and keyboard shortcut in Note Keeper is
            tuned so you spend less time organizing and more time thinking.”
          </p>
          <footer className="mt-5 text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">
              Hana Takahashi
            </span>
            <span className="mx-2">·</span>
            Founder &amp; Product Design Lead
          </footer>
        </blockquote>
      </section>

      {/* Principles */}
      <section className="border-y border-border bg-muted/30 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
          <div className="mb-10 max-w-2xl">
            <h2 className="font-[var(--font-heading)] text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              What guides every release
            </h2>
            <p className="mt-4 leading-7 text-muted-foreground">
              Three practical principles that shape how Note Keeper looks,
              feels, and stores your notes.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {principles.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="rounded-2xl border border-border bg-card p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
                >
                  <div
                    className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl ${item.color}`}
                  >
                    <Icon className="h-6 w-6 text-primary" />
                  </div>

                  <h3 className="text-lg font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="rounded-3xl border border-border bg-[var(--note-lavender)] p-8 sm:p-12">
          <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">
            Ready to try Note Keeper?
          </h2>
          <p className="mt-3 max-w-2xl leading-7 text-muted-foreground">
            Open the workspace to create your first note, or send us a message
            if you have feedback.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/workspace"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Open Workspace <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-xl border border-border bg-background px-6 py-3 font-semibold text-foreground transition-colors hover:bg-muted"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </StaticPageLayout>
  );
}
