"use client";

import SectionWrapper from "@/components/ui/SectionWrapper";
import GlassCard from "@/components/ui/GlassCard";
import { MapPin, GraduationCap, Code2, Layers } from "lucide-react";

const highlights = [
    {
        icon: <Code2 size={20} />,
        title: "Architecture-First Engineer",
        description:
            "Every project starts with Clean Architecture, SOLID principles, and repository pattern. Decisions are evaluated against production failure modes before writing code.",
    },
    {
        icon: <GraduationCap size={20} />,
        title: "B.Tech in Computer Science",
        description:
            "Strong CS fundamentals — data structures, OOP, database design, and system design thinking. Applied in shipped, production-style projects.",
    },
    {
        icon: <Layers size={20} />,
        title: "Full-Stack Ownership",
        description:
            "Comfortable across the stack: Android with lifecycle-aware components, MERN-based web apps, API error handling, production debugging, and data integrity enforcement.",
    },
    {
        icon: <MapPin size={20} />,
        title: "Based in India",
        description:
            "Available for immediate joining. Open to on-site, hybrid, and remote roles across India.",
    },
];

export default function About() {
    return (
        <SectionWrapper id="about">
            <div className="mb-4 text-sm font-medium uppercase tracking-widest text-accent">
                About
            </div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Engineering with{" "}
                <span className="text-gradient">production intent</span>
            </h2>
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
                I&apos;m an Android and backend engineer who treats every project like
                it will run in production unsupervised. My work centers on clean
                architecture, strict separation of concerns, and deterministic data
                flow. I apply dependency injection, repository pattern, and
                lifecycle-safe patterns because they prevent the failures I&apos;ve
                designed against — not because they&apos;re buzzwords.
            </p>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
                On the Android side, I built FieldTrack — a complete workforce tracking
                system with Kotlin, Supabase, and PostgreSQL featuring RLS enforcement,
                cancellation-proof sync, and coordinated two-phase checkout. On the web
                side, I&apos;ve built full-stack applications with the MERN stack including
                authenticated e-commerce platforms with payment integration, role-based
                access, and RESTful API architecture.
            </p>

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {highlights.map((h, i) => (
                    <GlassCard
                        key={h.title}
                        glow
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: i * 0.1 }}
                    >
                        <div className="mb-3 inline-flex rounded-lg bg-accent/10 p-2.5 text-accent">
                            {h.icon}
                        </div>
                        <h3 className="text-sm font-semibold text-foreground">
                            {h.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted">
                            {h.description}
                        </p>
                    </GlassCard>
                ))}
            </div>
        </SectionWrapper>
    );
}
