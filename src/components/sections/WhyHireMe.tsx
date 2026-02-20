"use client";

import SectionWrapper from "@/components/ui/SectionWrapper";
import GlassCard from "@/components/ui/GlassCard";
import { CheckCircle2, Target, Wrench, Users, Bug } from "lucide-react";

const reasons = [
    {
        icon: <Wrench size={16} />,
        text: "Built production-style systems independently — architecture, backend, Android, security — end to end.",
    },
    {
        icon: <Target size={16} />,
        text: "Strong Android + backend integration capability with real sync, auth, and data integrity experience.",
    },
    {
        icon: <Bug size={16} />,
        text: "Comfortable debugging lifecycle issues, concurrency bugs, and API failures under production constraints.",
    },
    {
        icon: <CheckCircle2 size={16} />,
        text: "Focused on reliability and data integrity — every decision is evaluated against failure modes.",
    },
    {
        icon: <Users size={16} />,
        text: "Thinks in systems, not just UI features. Comfortable owning the full feature lifecycle from problem to deployment.",
    },
];

export default function WhyHireMe() {
    return (
        <SectionWrapper id="why-hire-me">
            <div className="mb-4 text-sm font-medium uppercase tracking-widest text-accent">
                Value Proposition
            </div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Why <span className="text-gradient">Hire Me</span>
            </h2>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {reasons.map((r, i) => (
                    <GlassCard
                        key={i}
                        glow
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: i * 0.08 }}
                        className="flex items-start gap-3"
                    >
                        <span className="mt-0.5 shrink-0 text-accent">{r.icon}</span>
                        <p className="text-sm leading-relaxed text-muted">{r.text}</p>
                    </GlassCard>
                ))}
            </div>
        </SectionWrapper>
    );
}
