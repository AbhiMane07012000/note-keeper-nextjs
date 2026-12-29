
import Link from "next/link";
import {
    Pin,
    Search,
    LayoutGrid,
    ArchiveRestore,
    ArrowRight,
} from "lucide-react";

import { buttonVariants } from "@/components/ui/button";

const features = [
    {
        title: "Pin what stays top of mind",
        description:
            "Anchor active checklists, sprint goals, and meeting agendas to the top of your board with one click.",
        icon: Pin,
    },
    {
        title: "Instant search across every card",
        description:
            "Filter titles and note bodies as you type so older drafts and saved links surface immediately.",
        icon: Search,
    },
    {
        title: "Switch between Grid and List",
        description:
            "Browse visually in a responsive card grid or switch to a compact list when scanning long collections.",
        icon: LayoutGrid,
    },
    {
        title: "Safe Archive and Trash recovery",
        description:
            "Keep your main board clean by archiving finished notes, with a 30-day Trash window before permanent removal.",
        icon: ArchiveRestore,
    },
];

export default function Features() {
    return (
        <section
            id="features"
            className="bg-muted/30 h-auto min-h-screen py-20 sm:py-28 lg:py-24"
        >
            <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

                {/* Section Heading */}
                <div className="max-w-2xl">

                    <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                        Designed for quiet, reliable daily work
                    </h2>

                    <p className="mt-3 text-sm leading-6 text-muted-foreground sm:text-base">
                        Everything you need to capture ideas, organize projects,
                        and revisit past decisions without heavy nested menus.
                    </p>
                </div>

                {/* Features Grid */}
                <div className="mt-8 grid gap-x-12 gap-y-7 sm:grid-cols-2">
                    {features.map((feature) => {
                        const Icon = feature.icon;

                        return (
                            <div
                                key={feature.title}
                                className="flex items-start gap-3"
                            >
                                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-primary/10 bg-note-lavender text-primary">
                                    <Icon className="size-4" />
                                </div>

                                <div>
                                    <h3 className="text-sm font-semibold text-foreground sm:text-base">
                                        {feature.title}
                                    </h3>

                                    <p className="mt-1.5 text-xs leading-[1.7] text-muted-foreground sm:text-sm">
                                        {feature.description}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* CTA Banner */}
                <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-[20px] border border-primary/10 bg-note-lavender p-5 sm:flex-row sm:items-center sm:p-7">
                    <div>
                        <h3 className="text-xl font-bold tracking-tight text-note-text sm:text-2xl">
                            Your notes, organized and ready.
                        </h3>

                        <p className="mt-2 text-xs leading-5 text-note-muted sm:text-sm">
                            Jump straight into the Note Keeper workspace to create,
                            pin, and organize your first note.
                        </p>
                    </div>

                    <Link
                        href="/workspace"
                        className={buttonVariants({
                            className:
                                "h-10 shrink-0 gap-2 rounded-xl px-5 font-semibold",
                        })}
                    >
                        Open My Notes
                        <ArrowRight className="size-4" />
                    </Link>
                </div>

            </div>
        </section>
    );
}
