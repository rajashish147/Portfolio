"use client";

import SectionWrapper from "@/components/ui/SectionWrapper";
import GlassCard from "@/components/ui/GlassCard";
import {
    Smartphone,
    Server,
    Database,
    Shield,
    Code2,
    Wrench,
} from "lucide-react";

const categories = [
    {
        title: "Mobile Development",
        icon: <Smartphone size={18} />,
        skills: [
            "Kotlin",
            "Android Architecture (MVVM)",
            "Clean Architecture",
            "Foreground Services",
            "Google Maps SDK",
            "Lifecycle-aware Components",
            "Location Tracking Systems",
            "Dependency Injection",
        ],
    },
    {
        title: "Backend & Systems",
        icon: <Server size={18} />,
        skills: [
            "Supabase",
            "PostgreSQL",
            "REST API Integration",
            "Authentication & Authorization",
            "Row Level Security (RLS)",
            "Background Job Reliability",
            "Sync Architecture Design",
            "API Error Handling",
        ],
    },
    {
        title: "Databases",
        icon: <Database size={18} />,
        skills: [
            "PostgreSQL",
            "Room (SQLite)",
            "MySQL",
            "MongoDB",
            "Schema Design",
            "Data Integrity",
        ],
    },
    {
        title: "Security",
        icon: <Shield size={18} />,
        skills: [
            "Secure Logging",
            "JWT-safe Handling",
            "Authorization Enforcement",
            "Controlled Access Systems",
            "Production Debugging",
        ],
    },
    {
        title: "Architecture & Patterns",
        icon: <Wrench size={18} />,
        skills: [
            "SOLID Principles",
            "Repository Pattern",
            "Clean Architecture",
            "Dependency Injection",
            "Separation of Concerns",
            "System Design Fundamentals",
        ],
    },
    {
        title: "Languages",
        icon: <Code2 size={18} />,
        skills: ["Kotlin", "Java", "Python", "JavaScript", "SQL"],
    },
];

export default function Skills() {
    return (
        <SectionWrapper id="skills">
            <div className="mb-4 text-sm font-medium uppercase tracking-widest text-accent">
                Skills
            </div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Technical <span className="text-gradient">Arsenal</span>
            </h2>
            <p className="mt-4 max-w-2xl text-base text-muted">
                Every skill listed here is backed by code I&apos;ve written and
                systems I&apos;ve shipped. No padding.
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {categories.map((cat, i) => (
                    <GlassCard
                        key={cat.title}
                        glow
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: i * 0.08 }}
                    >
                        <div className="mb-4 flex items-center gap-2">
                            <span className="inline-flex rounded-lg bg-accent/10 p-2 text-accent">
                                {cat.icon}
                            </span>
                            <h3 className="text-sm font-semibold text-foreground">
                                {cat.title}
                            </h3>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {cat.skills.map((s) => (
                                <span
                                    key={s}
                                    className="rounded-lg border border-border bg-surface px-2.5 py-1 text-xs font-medium text-muted transition-colors hover:border-accent/30 hover:text-foreground"
                                >
                                    {s}
                                </span>
                            ))}
                        </div>
                    </GlassCard>
                ))}
            </div>
        </SectionWrapper>
    );
}
