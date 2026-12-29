
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Lightbulb,
  Mail,
  MessageSquare,
} from "lucide-react";
import StaticPageLayout from "@/components/layouts/StaticPageLayout";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact the Note Keeper team with questions, feedback, feature requests, or bug reports.",
};

export default function ContactPage() {
  return (
    <StaticPageLayout>
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20 lg:px-10">
        {/* Heading */}
        <div className="mb-12 max-w-3xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-[var(--note-blue)] px-4 py-2 text-sm font-semibold text-foreground">
            <Mail className="h-4 w-4" />
            Get in Touch
          </div>

          <h1 className="font-[var(--font-heading)] text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Contact Us
          </h1>

          <p className="mt-5 text-base leading-8 text-muted-foreground sm:text-lg">
            Have a question about Note Keeper, spotted a layout quirk, or want
            to suggest a workflow improvement? Send us a note.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          {/* Contact information */}
          <aside className="space-y-5">
            <div className="rounded-2xl border border-border bg-[var(--note-blue)]/70 p-6">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-background">
                <Mail className="h-5 w-5 text-primary" />
              </div>

              <h2 className="font-semibold text-foreground">Support Email</h2>
              <a
                href="mailto:support@notekeeper.app"
                className="mt-2 inline-block text-sm font-medium text-primary hover:underline"
              >
                support@notekeeper.app
              </a>
              <p className="mt-2 text-sm text-muted-foreground">
                Typical reply within 1 business day
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-[var(--note-yellow)]/70 p-6">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-background">
                <Lightbulb className="h-5 w-5 text-primary" />
              </div>

              <h2 className="font-semibold text-foreground">
                Feature Ideas &amp; Feedback
              </h2>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">
                Tell us which shortcuts, export options, or reminder views
                would help your daily workflow most.
              </p>
            </div>
          </aside>

          {/* Contact form */}
          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
            <div className="mb-7">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--note-lavender)]">
                <MessageSquare className="h-5 w-5 text-primary" />
              </div>

              <h2 className="text-2xl font-semibold text-foreground">
                Send a message
              </h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Fill out the details below and we will follow up by email.
              </p>
            </div>

            <form
              action="mailto:support@notekeeper.app"
              method="post"
              encType="text/plain"
              className="space-y-5"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="flex flex-col gap-2 text-sm font-medium text-foreground">
                  Full Name
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    required
                    className="h-12 rounded-xl border border-border bg-background px-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
                  />
                </label>

                <label className="flex flex-col gap-2 text-sm font-medium text-foreground">
                  Email Address
                  <input
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    required
                    className="h-12 rounded-xl border border-border bg-background px-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-2 text-sm font-medium text-foreground">
                Topic
                <select
                  name="topic"
                  defaultValue="General Question"
                  className="h-12 rounded-xl border border-border bg-background px-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
                >
                  <option>General Question</option>
                  <option>Feature Request</option>
                  <option>Bug Report</option>
                  <option>Terms &amp; Privacy</option>
                </select>
              </label>

              <label className="flex flex-col gap-2 text-sm font-medium text-foreground">
                Message
                <textarea
                  name="message"
                  rows={6}
                  placeholder="How can we help you?"
                  required
                  className="resize-y rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
                />
              </label>

              <p className="text-xs leading-5 text-muted-foreground">
                By sending, you agree to our{" "}
                <Link
                  href="/terms-and-conditions"
                  className="font-medium text-primary hover:underline"
                >
                  Terms &amp; Conditions
                </Link>
                .
              </p>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 font-semibold text-primary-foreground transition-opacity hover:opacity-90 sm:w-auto"
              >
                Send Message <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </section>
    </StaticPageLayout>
  );
}
