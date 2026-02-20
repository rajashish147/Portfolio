"use client";

import SectionWrapper from "@/components/ui/SectionWrapper";
import GlassCard from "@/components/ui/GlassCard";
import { TrendingUp } from "lucide-react";

const learningItems = [
    "Advanced System Design — service decomposition, load balancing, and message queue patterns",
    "Distributed Systems Fundamentals — consistency models, CAP tradeoffs, and fault tolerance",
    "Backend Scalability Patterns — horizontal scaling, connection pooling, and rate limiting",
    "Database Optimization — indexing strategies, query profiling, and partitioning",
    "Performance Profiling — latency analysis, memory optimization, and bottleneck identification",
];

export default function LearningNext() {
    return (
        <SectionWrapper id="learning">
            <div className="mb-4 text-sm font-medium uppercase tracking-widest text-accent">
                Growth
            </div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Currently <span className="text-gradient">Exploring</span>
            </h2>
            <p className="mt-4 max-w-2xl text-base text-muted">
                Building depth doesn&apos;t stop at shipping. These are the areas I&apos;m actively investing in.
            </p>

            <GlassCard className="mt-8" hover={false}>
                <ul className="space-y-3">
                    {learningItems.map((item, i) => (
                        <li
                            key={i}
                            className="flex items-start gap-3 text-sm text-muted"
                        >
                            <TrendingUp
                                size={14}
                                className="mt-0.5 shrink-0 text-accent"
                            />
                            {item}
                        </li>
                    ))}
                </ul>
            </GlassCard>
        </SectionWrapper>
    );
}
