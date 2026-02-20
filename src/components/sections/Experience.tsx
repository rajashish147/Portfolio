"use client";

import SectionWrapper from "@/components/ui/SectionWrapper";
import { motion } from "framer-motion";

const timeline = [
    {
        year: "2024 – Present",
        title: "Production-Grade Engineering",
        description:
            "Built FieldTrack — an enterprise workforce tracking system with deterministic sync, RLS enforcement, coordinated checkout, and production-safe auth handling. Designed for zero-trust multi-user environments.",
        highlight: true,
    },
    {
        year: "2023 – 2024",
        title: "Full-Stack Deepening",
        description:
            "Developed full-stack applications combining React frontends with structured backend APIs. Focused on authentication patterns, database schema design, and clean separation of concerns across the stack.",
        highlight: false,
    },
    {
        year: "2022 – 2023",
        title: "Android & Architecture Focus",
        description:
            "Shifted from writing features to designing systems. Adopted MVVM rigorously, learned lifecycle-safe patterns, background processing, and foreground services for location-aware applications.",
        highlight: false,
    },
    {
        year: "2021 – 2022",
        title: "Foundation & Exploration",
        description:
            "Started with core computer science — data structures, algorithms, and OOP. Built foundational projects in Java and Python, exploring web development and database design fundamentals.",
        highlight: false,
    },
];

export default function Experience() {
    return (
        <SectionWrapper id="experience">
            <div className="mb-4 text-sm font-medium uppercase tracking-widest text-accent">
                Journey
            </div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Engineering <span className="text-gradient">Timeline</span>
            </h2>
            <p className="mt-4 max-w-2xl text-base text-muted">
                From learning fundamentals to building production-grade systems — a
                progression driven by curiosity and engineering discipline.
            </p>

            {/* Timeline */}
            <div className="relative mt-12 ml-4 border-l border-border pl-8 sm:ml-8">
                {timeline.map((item, i) => (
                    <motion.div
                        key={item.year}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: i * 0.12 }}
                        className="relative mb-12 last:mb-0"
                    >
                        {/* Dot */}
                        <div
                            className={`absolute -left-[2.55rem] top-1 h-3 w-3 rounded-full border-2 ${item.highlight
                                    ? "border-accent bg-accent shadow-lg shadow-accent/30"
                                    : "border-border bg-background"
                                }`}
                        />

                        {/* Year badge */}
                        <span
                            className={`inline-block rounded-md px-2.5 py-0.5 text-xs font-semibold ${item.highlight
                                    ? "bg-accent/10 text-accent"
                                    : "bg-surface text-muted"
                                }`}
                        >
                            {item.year}
                        </span>

                        <h3 className="mt-2 text-base font-semibold text-foreground">
                            {item.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted">
                            {item.description}
                        </p>
                    </motion.div>
                ))}
            </div>
        </SectionWrapper>
    );
}
