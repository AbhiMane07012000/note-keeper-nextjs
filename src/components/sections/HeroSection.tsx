
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ListFilter,
  NotebookPen,
  Pin,
  Search,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card";

const sampleNotes = [
  {
    title: "Q1 Roadmap Priorities",
    content: "Finalize offline sync, keyboard shortcuts, and quick search filters.",
    date: "Dec 28",
    category: "Pinned",
    color: "bg-note-blue",
    pinned: true,
  },
  {
    title: "Design Review Notes",
    content: "Keep card spacing consistent across Grid and List layouts.",
    date: "Dec 27",
    category: "Design",
    color: "bg-note-lavender",
    pinned: false,
  },
  {
    title: "Reading List 2027",
    content: "The Design of Everyday Things, Shape Up, and Grid Systems.",
    date: "Dec 25",
    category: "Personal",
    color: "bg-note-yellow",
    pinned: false,
  },
  {
    title: "Weekend Trip Checklist",
    content: "Camera charger, train tickets, trail map, and thermos.",
    date: "Dec 22",
    category: "Travel",
    color: "bg-note-mint",
    pinned: false,
  },
];

const benefits = [
  "Instant local storage",
  "Grid & List views",
  "5 pastel note colors",
];

function NoteCard({
  title,
  content,
  date,
  category,
  color,
  pinned,
}: (typeof sampleNotes)[number]) {
  return (
    <article
      className={`${color} flex min-h-[140px] flex-col justify-between rounded-xl border border-note-text/10 p-3 transition-transform duration-200 hover:-translate-y-1`}
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-sm font-semibold leading-5 text-note-text">
          {title}
        </h3>

        <div className="shrink-0 rounded-full bg-white/60 p-1.5">
          <Pin
            className={`size-3.5 ${
              pinned
                ? "fill-blue-600 text-blue-600"
                : "text-note-muted"
            }`}
          />
        </div>
      </div>

      <p className="my-2 text-xs leading-[1.6] text-note-muted">
        {content}
      </p>

      <div className="flex items-center justify-between gap-2 text-[10px] font-medium text-note-text">
        <span>{date}</span>
        <span>{category}</span>
      </div>
    </article>
  );
}

function WorkspacePreview() {
  return (
    <Card
      className="w-full rounded-[22px] border-border/70 bg-card shadow-sm"
    >
      <CardHeader className="flex flex-row items-center justify-between gap-2 px-4 pb-3 pt-4">
        <div className="flex items-center gap-2">
          <div className="flex size-7 items-center justify-center rounded-lg bg-note-lavender text-note-text">
            <NotebookPen className="size-4" />
          </div>

          <span className="text-sm font-semibold text-card-foreground">
            My Notes
          </span>
        </div>

        <div className="flex items-center gap-1.5 rounded-full bg-muted px-2.5 py-1 text-[10px] font-medium text-muted-foreground">
          <Search className="size-3" />
          Quick filter
        </div>
      </CardHeader>

      <CardContent className="px-4 pb-4">
        <div className="grid grid-cols-2 gap-3">
          {sampleNotes.map((note) => (
            <NoteCard key={note.title} {...note} />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export default function HeroSection() {
  return (
    <section id="workspace" className="relative overflow-hidden bg-muted/30 min-h-screen py-20 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-10">

        {/* Hero Content */}
        <div className="flex flex-col items-start">
          <Badge
            variant="secondary"
            className="mb-5 gap-2 rounded-full border border-primary/10 bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary"
          >
            <ListFilter className="size-3" />
            Focused Note-Taking
          </Badge>

          <h1 className="max-w-xl text-3xl font-bold leading-[1.2] tracking-tight text-foreground sm:text-4xl lg:text-[42px]">
            Capture thoughts in seconds.
            <br className="hidden sm:block" />
            Find them when they matter.
          </h1>

          <p className="mt-5 max-w-lg text-sm leading-6 text-muted-foreground sm:text-base">
            Note Keeper brings together quick capture, pinned priorities,
            and soft pastel organization in a calm workspace that stays
            out of your way.
          </p>

          {/* CTA Buttons */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="/workspace"
              className={buttonVariants({
                className: "h-11 gap-2 rounded-xl px-5 font-semibold",
              })}
            >
              <ArrowRight className="size-4" />
              Start Writing
            </Link>

            <Link
              href="/workspace"
              className={buttonVariants({
                variant: "secondary",
                className: "h-11 rounded-xl px-5 font-semibold",
              })}
            >
              View Pinned Notes
            </Link>
          </div>

          {/* Benefits */}
          <div className="mt-5 flex w-full flex-wrap items-center gap-x-5 gap-y-3 border-t border-border/70 pt-4">
            {benefits.map((benefit) => (
              <div
                key={benefit}
                className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground"
              >
                <CheckCircle2 className="size-3.5 shrink-0 text-primary" />
                {benefit}
              </div>
            ))}
          </div>
        </div>

        {/* Workspace Preview */}
        <div className="mx-auto w-full max-w-[440px] lg:max-w-none">
          <WorkspacePreview />
        </div>
      </div>
    </section>
  );
}
