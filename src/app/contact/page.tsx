
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Mail,
  Lightbulb,
  MessageSquare,
} from "lucide-react";

import StaticPageLayout from "@/components/layouts/StaticPageLayout";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Note Keeper for support, questions, feedback, and feature suggestions.",
};

export default function ContactPage() {
  return (
    <StaticPageLayout>
      <section className="bg-background">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
            {/* Left column */}
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[var(--note-blue)] px-3 py-1.5 text-xs font-semibold text-foreground">
                <Mail className="size-3.5" />
                Get in Touch
              </div>

              <h1 className="font-[var(--font-heading)] text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Contact Us
              </h1>

              <p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">
                Have a question about Note Keeper, spotted a layout quirk, or
                want to suggest a workflow improvement? Send us a note.
              </p>

              <div className="mt-6 space-y-4">
                <Card className="border-border bg-card shadow-none">
                  <CardContent className="flex gap-3 p-4">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[var(--note-blue)]">
                      <Mail className="size-4 text-primary" />
                    </div>

                    <div className="min-w-0">
                      <h2 className="text-sm font-bold text-foreground">
                        Support Email
                      </h2>

                      <a
                        href="mailto:support@notekeeper.app"
                        className="mt-1 block break-all text-xs font-medium text-muted-foreground hover:text-primary"
                      >
                        support@notekeeper.app
                      </a>

                      <p className="mt-1 text-xs text-muted-foreground">
                        Typical reply within 1 business day
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-border bg-[var(--note-lavender)]/60 shadow-none">
                  <CardContent className="flex gap-3 p-4">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-background">
                      <Lightbulb className="size-4 text-primary" />
                    </div>

                    <div>
                      <h2 className="text-sm font-bold text-foreground">
                        Feature Ideas &amp; Feedback
                      </h2>
                      <p className="mt-1 text-xs leading-5 text-muted-foreground">
                        Tell us which shortcuts, export options, or reminder
                        views would help your daily workflow most.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Right column - Contact form */}
            <Card className="border-border bg-card shadow-sm">
              <CardHeader className="space-y-1 px-5 pt-5 sm:px-6 sm:pt-6">
                <CardTitle className="flex items-center gap-2 text-lg font-bold">
                  <MessageSquare className="size-4 text-primary" />
                  Send a message
                </CardTitle>

                <CardDescription className="text-xs">
                  Fill out the details below and we will follow up by email.
                </CardDescription>
              </CardHeader>

              <CardContent className="px-5 pb-5 sm:px-6 sm:pb-6">
                <form
                  action="mailto:support@notekeeper.app"
                  method="post"
                  encType="text/plain"
                  className="space-y-4"
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="fullName" className="text-xs">
                        Full Name
                      </Label>
                      <Input
                        id="fullName"
                        name="name"
                        placeholder="Abhijeet Mane"
                        required
                        className="h-10 rounded-lg text-xs"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-xs">
                        Email Address
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="you@domain.com"
                        required
                        className="h-10 rounded-lg text-xs"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="topic" className="text-xs">
                      Topic
                    </Label>

                    <Select name="topic" defaultValue="general">
                      <SelectTrigger
                        id="topic"
                        className="h-10 w-full rounded-lg text-xs"
                      >
                        <SelectValue placeholder="Select a topic" />
                      </SelectTrigger>

                      <SelectContent>
                        <SelectItem value="general">
                          General Question
                        </SelectItem>
                        <SelectItem value="feature">
                          Feature Request
                        </SelectItem>
                        <SelectItem value="bug">
                          Bug Report
                        </SelectItem>
                        <SelectItem value="terms">
                          Terms &amp; Privacy
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-xs">
                      Message
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="Share the details of your question or feedback..."
                      required
                      rows={5}
                      className="min-h-28 resize-y rounded-lg text-xs leading-5"
                    />
                  </div>

                  <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-[11px] leading-5 text-muted-foreground">
                      By sending, you agree to our{" "}
                      <Link
                        href="/terms-and-conditions"
                        className="font-semibold text-primary hover:underline"
                      >
                        Terms &amp; Conditions
                      </Link>
                      .
                    </p>

                    <Button type="submit" className="shrink-0 gap-2">
                      Send Message
                      <ArrowRight className="size-4" />
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </StaticPageLayout>
  );
}
