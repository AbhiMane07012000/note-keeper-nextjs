
"use client";

import { useState } from "react";
import {
    Archive,
    ChevronRight,
    FileText,
    Pin,
    Trash2,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

const pastelColors = [
    {
        name: "Ice Tint",
        className: "bg-note-blue",
        value: "blue",
    },
    {
        name: "Soft Pink",
        className: "bg-note-pink",
        value: "pink",
    },
    {
        name: "Lavender",
        className: "bg-note-lavender",
        value: "lavender",
    },
    {
        name: "Mint",
        className: "bg-note-mint",
        value: "mint",
    },
    {
        name: "Butter",
        className: "bg-note-yellow",
        value: "yellow",
    },
];

const workspaceViews = [
    {
        title: "All Notes",
        description: "Create, search & filter",
        icon: FileText,
        href: "#workspace",
    },
    {
        title: "Pinned Notes",
        description: "Keep priorities on top",
        icon: Pin,
        href: "#workspace",
    },
    {
        title: "Archive",
        description: "Store completed notes",
        icon: Archive,
        href: "#workspace",
    },
    {
        title: "Trash",
        description: "30-day restore window",
        icon: Trash2,
        href: "#workspace",
    },
];

export default function PastelSelection() {
    const [selectedColor, setSelectedColor] = useState("blue");

    const activeColor =
        pastelColors.find((color) => color.value === selectedColor) ??
        pastelColors[0];

    return (
        <section
            id="themes"
            className="scroll-mt-20 min-h-screen h-auto bg-background py-20 sm:py-20 lg:py-20"
        >
            <div className="mx-auto grid max-w-7xl gap-6 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.25fr] lg:px-10">

                {/* Pastel Color Selection */}
                <Card className="rounded-[22px] border border-dashed border-primary/60 bg-card p-5 shadow-none sm:p-6">
                    <div>
                        <h2 className="text-lg font-bold tracking-tight text-foreground">
                            Color-coded clarity
                        </h2>

                        <p className="mt-2 text-sm leading-6 text-muted-foreground">
                            Pick a pastel surface for each note so work plans,
                            personal checklists, and creative sparks stand apart
                            at a glance.
                        </p>
                    </div>

                    {/* Live Note Preview */}
                    <div
                        className={`${activeColor.className} mt-5 rounded-xl border border-note-text/10 p-4 transition-colors duration-300`}
                    >
                        <div className="flex items-center justify-between gap-3">
                            <h3 className="text-sm font-bold text-note-text">
                                Product Launch Sprint
                            </h3>

                            <Badge className="rounded-full border-0 bg-white/70 text-note-text hover:bg-white/70">
                                {activeColor.name}
                            </Badge>
                        </div>

                        <p className="mt-3 text-xs leading-5 text-note-muted">
                            Click a swatch below to preview how each pastel tint
                            pairs with crisp dark charcoal typography.
                        </p>
                    </div>

                    {/* Color Picker */}
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                        <span className="text-xs font-medium text-note-muted">
                            Try a card tint
                        </span>

                        <div className="flex items-center gap-2">
                            {pastelColors.map((color) => {
                                const isSelected = selectedColor === color.value;

                                return (
                                    <button
                                        key={color.value}
                                        type="button"
                                        onClick={() => setSelectedColor(color.value)}
                                        aria-label={`Select ${color.name} color`}
                                        aria-pressed={isSelected}
                                        title={color.name}
                                        className={`size-6 rounded-full border border-note-text/20 ${color.className} transition-all duration-200 hover:scale-110 ${isSelected
                                                ? "ring-2 ring-primary ring-offset-2 ring-offset-card"
                                                : ""
                                            }`}
                                    />
                                );
                            })}
                        </div>
                    </div>
                </Card>

                {/* Workspace Workflow */}
                <Card
                    className="rounded-[22px] border border-dashed border-primary/60 bg-card p-5 shadow-none sm:p-6"
                >
                    <div>
                        <h2 className="text-lg font-bold tracking-tight text-foreground">
                            {`Every stage of a note's life`}
                        </h2>

                        <p className="mt-2 text-sm leading-6 text-muted-foreground">
                            Move smoothly from fast capture to pinned focus, tidy
                            archiving, and a 30-day Trash safety net. Jump directly
                            into any view below.
                        </p>
                    </div>

                    {/* Workspace Cards */}
                    <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {workspaceViews.map((view) => {
                            const Icon = view.icon;

                            return (
                                <a
                                    key={view.title}
                                    href={view.href}
                                    className="group flex items-center justify-between gap-3 rounded-2xl border border-border/70 bg-muted/20 p-4 transition-all duration-200 hover:border-primary/30 hover:bg-accent"
                                >
                                    <div className="flex items-center gap-3">
                                        <Icon className="size-4 shrink-0 text-primary" />

                                        <div>
                                            <h3 className="text-sm font-semibold text-foreground">
                                                {view.title}
                                            </h3>

                                            <p className="mt-0.5 text-xs text-muted-foreground">
                                                {view.description}
                                            </p>
                                        </div>
                                    </div>

                                    <ChevronRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1" />
                                </a>
                            );
                        })}
                    </div>
                </Card>
            </div>
        </section>
    );
}
