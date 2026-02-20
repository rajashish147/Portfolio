"use client";

import SectionWrapper from "@/components/ui/SectionWrapper";
import GlassCard from "@/components/ui/GlassCard";
import {
    ShoppingBag,
    Server,
    Database,
    Shield,
    CreditCard,
    CheckCircle2,
} from "lucide-react";

export default function Projects() {
    return (
        <SectionWrapper id="projects">
            <div className="mb-4 text-sm font-medium uppercase tracking-widest text-accent">
                Projects
            </div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Other <span className="text-gradient">Work</span>
            </h2>
            <p className="mt-4 max-w-2xl text-base text-muted">
                Full-stack projects demonstrating end-to-end ownership and clean
                architectural thinking.
            </p>

            <div className="mt-10 space-y-6">
                {/* ── MERN-Pay ── */}
                <GlassCard
                    glow
                    className="flex flex-col"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    {/* Header */}
                    <div className="-mx-6 -mt-6 mb-6 rounded-t-2xl bg-gradient-to-r from-emerald-500/20 to-teal-500/20 px-6 py-5">
                        <div className="flex items-center gap-3">
                            <span className="text-emerald-400">
                                <ShoppingBag size={20} />
                            </span>
                            <div>
                                <h3 className="font-semibold text-foreground">
                                    MERN-Pay
                                </h3>
                                <p className="text-xs text-muted">
                                    Full-Stack E-Commerce Platform with Payment Integration
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Role & Stack */}
                    <p className="mb-4 text-sm text-muted">
                        <span className="font-medium text-foreground/70">Role:</span>{" "}
                        Full-Stack Developer &nbsp;·&nbsp;
                        <span className="font-medium text-foreground/70">Stack:</span>{" "}
                        MongoDB, Express, React, Node.js
                    </p>

                    {/* Tech tags */}
                    <div className="mb-5 flex flex-wrap gap-2">
                        {["MongoDB", "Express", "React", "Node.js", "REST API", "JWT"].map(
                            (t) => (
                                <span
                                    key={t}
                                    className="rounded-md border border-border bg-surface px-2 py-0.5 text-xs text-muted"
                                >
                                    {t}
                                </span>
                            )
                        )}
                    </div>

                    <div className="grid gap-6 md:grid-cols-2">
                        {/* Problem & System Design */}
                        <div>
                            <h4 className="mb-2 flex items-center gap-2 text-sm font-semibold text-foreground">
                                <Database size={14} className="text-accent" />
                                Problem &amp; System Design
                            </h4>
                            <p className="text-sm leading-relaxed text-muted">
                                Handcrafted-product sellers needed a structured marketplace
                                with buyer/admin role separation, secure payment processing,
                                and order lifecycle tracking — built as a complete MERN
                                application with modular backend architecture.
                            </p>
                        </div>

                        {/* Core Features */}
                        <div>
                            <h4 className="mb-2 flex items-center gap-2 text-sm font-semibold text-foreground">
                                <CreditCard size={14} className="text-accent" />
                                Core Features
                            </h4>
                            <ul className="space-y-1.5 text-sm text-muted">
                                <li className="flex items-start gap-2">
                                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent/60" />
                                    User authentication with Buyer/Admin role separation
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent/60" />
                                    Product listing CRUD with cart management
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent/60" />
                                    Payment gateway integration with order placement
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent/60" />
                                    Order status tracking and lifecycle management
                                </li>
                            </ul>
                        </div>

                        {/* Backend Architecture */}
                        <div>
                            <h4 className="mb-2 flex items-center gap-2 text-sm font-semibold text-foreground">
                                <Server size={14} className="text-accent" />
                                Backend Architecture
                            </h4>
                            <ul className="space-y-1.5 text-sm text-muted">
                                <li className="flex items-start gap-2">
                                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent/60" />
                                    Normalized MongoDB schema with referential integrity
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent/60" />
                                    RESTful API design with versioned endpoints
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent/60" />
                                    Modular architecture: routes → controllers → services
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent/60" />
                                    Role-based access enforcement and payment verification
                                </li>
                            </ul>
                        </div>

                        {/* Impact */}
                        <div>
                            <h4 className="mb-2 flex items-center gap-2 text-sm font-semibold text-foreground">
                                <CheckCircle2 size={14} className="text-emerald-400" />
                                Impact
                            </h4>
                            <ul className="space-y-1.5 text-sm text-muted">
                                <li className="flex items-start gap-2">
                                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-emerald-400/60" />
                                    Designed schema supporting 1,000+ product records
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-emerald-400/60" />
                                    Structured backend for horizontal feature scalability
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-emerald-400/60" />
                                    Optimized queries via efficient data modeling
                                </li>
                            </ul>
                        </div>
                    </div>
                </GlassCard>
            </div>
        </SectionWrapper>
    );
}
