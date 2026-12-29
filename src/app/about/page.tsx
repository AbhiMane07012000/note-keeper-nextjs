
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Zap,
  Palette,
  Shield,
  MonitorSmartphone,
  BookOpen,
} from "lucide-react";

import StaticPageLayout from "@/components/layouts/StaticPageLayout";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover the story and principles behind Note Keeper, a calmer home for everyday thoughts.",
};

const principles = [
  {
    title: "Speed before ceremony",
    description:
      "Capture a title, a quick paragraph, and a color tag right from the top of your board—no mandatory templates or setup wizards.",
    icon: Zap,
    color: "bg-[var(--note-blue)]",
  },
  {
    title: "Color with restraint",
    description:
      "Five soft pastel card surfaces give visual grouping at a glance while preserving high-contrast dark charcoal readability.",
    icon: Palette,
    color: "bg-[var(--note-lavender)]",
  },
  {
    title: "Local-first peace of mind",
    description:
      "Your drafts stay responsive in local storage, backed by Archive and a 30-day Trash window so nothing is lost by accident.",
    icon: Shield,
    color: "bg-[var(--note-yellow)]",
  },
  {
    title: "Consistent across screens",
    description:
      "Whether you work from a wide desktop monitor or jot down a quick reminder on mobile, the layout adapts cleanly.",
    icon: MonitorSmartphone,
    color: "bg-[var(--note-mint)]",
  },
];

export default function AboutPage() {
  return (
    <StaticPageLayout>
      {/* Story and founder quote */}
      <section className="border-b border-border bg-background">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16 lg:px-10">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[var(--note-blue)] px-3 py-1.5 text-xs font-semibold text-foreground">
              <BookOpen className="size-3.5" />
              Our Story
            </div>

            <h1 className="max-w-xl font-[var(--font-heading)] text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl">
              A calmer home for everyday thoughts.
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
              Note Keeper started from a simple frustration: most note apps
              either feel like a crowded spreadsheet or bury quick ideas behind
              nested folders. We wanted a workspace that opens fast, uses color
              thoughtfully, and respects your focus.
            </p>
          </div>

          <Card className="border-border bg-card shadow-sm">
            <CardContent className="p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <Avatar className="size-11 shrink-0">
                  <AvatarImage
                    src="https://github.com/shadcn.png"
                    alt="Abhijeet Mane"
                  />
                  <AvatarFallback className="bg-[var(--note-pink)] text-sm font-semibold text-foreground">
                    AM
                  </AvatarFallback>
                </Avatar>

                <div>
                  <p className="text-sm font-semibold text-foreground">
                    Abhijeet Mane
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Developer
                  </p>
                </div>
              </div>

              <p className="mt-4 text-xs leading-6 text-muted-foreground sm:text-sm">
                “Great tools feel invisible when you are in flow. Every spacing
                choice, pastel card tint, and keyboard shortcut in Note Keeper
                is tuned so you spend less time organizing and more time
                thinking.”
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Principles */}
      <section className="bg-[var(--note-lavender)]/35">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
          <div className="mb-7">
            <h2 className="font-[var(--font-heading)] text-2xl font-bold tracking-tight text-foreground">
              What guides every release
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Three practical principles that shape how Note Keeper looks,
              feels, and stores your notes.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {principles.map((item) => {
              const Icon = item.icon;

              return (
                <Card
                  key={item.title}
                  className={`border-border/70 shadow-none ${item.color}`}
                >
                  <CardContent className="p-5">
                    <div className="mb-3 flex size-8 items-center justify-center rounded-lg bg-background/80">
                      <Icon className="size-4 text-primary" />
                    </div>

                    <h3 className="text-sm font-bold text-foreground">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-xs leading-5 text-muted-foreground sm:text-sm">
                      {item.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border bg-background">
        <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-5 rounded-2xl border border-border bg-card p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div>
              <h2 className="text-lg font-bold text-foreground">
                Ready to try Note Keeper?
              </h2>
              <p className="mt-1 text-xs leading-5 text-muted-foreground sm:text-sm">
                Open the workspace to create your first note, or send us a
                message if you have feedback.
              </p>
            </div>

            <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
              <Button
                nativeButton={false}
                render={<Link href="/workspace" />}
                className="gap-2"
              >
                Open Workspace
                <ArrowRight className="size-4" />
              </Button>

              <Button
                nativeButton={false}
                render={<Link href="/contact" />}
                variant="secondary"
              >
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      </section>
    </StaticPageLayout>
  );
}
