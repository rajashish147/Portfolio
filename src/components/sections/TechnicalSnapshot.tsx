"use client";

import { motion } from "framer-motion";
import {
    Smartphone,
    Server,
    Shield,
    Database,
    RefreshCw,
    GraduationCap,
    Lock,
    Layers,
    GitBranch,
    Component,
} from "lucide-react";

const items = [
    { icon: <GraduationCap size={14} />, label: "B.Tech Computer Science" },
    { icon: <Smartphone size={14} />, label: "Android (Kotlin, MVVM, Clean Architecture)" },
    { icon: <Layers size={14} />, label: "MERN Stack (MongoDB, Express, React, Node.js)" },
    { icon: <Database size={14} />, label: "PostgreSQL & Supabase" },
    { icon: <Server size={14} />, label: "REST API Design & Integration" },
    { icon: <RefreshCw size={14} />, label: "Background Sync Architecture" },
    { icon: <Shield size={14} />, label: "Role-Based Access Control (RLS)" },
    { icon: <Lock size={14} />, label: "Secure Logging & JWT Handling" },
    { icon: <GitBranch size={14} />, label: "Repository Pattern" },
    { icon: <Component size={14} />, label: "Lifecycle-aware Components" },
];

export default function TechnicalSnapshot() {
    return (
        <section className="px-4 pt-8 pb-0 sm:px-6 lg:px-8">
            <motion.div
                className="mx-auto max-w-4xl"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
            >
                <div className="glass-strong rounded-2xl px-6 py-5">
                    <p className="mb-3 text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
                        Technical Snapshot
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-2.5">
                        {items.map((item, i) => (
                            <motion.span
                                key={item.label}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.3, delay: i * 0.04 }}
                                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-medium text-foreground/80 transition-colors hover:border-accent/30 hover:text-foreground"
                            >
                                <span className="text-accent">{item.icon}</span>
                                {item.label}
                            </motion.span>
                        ))}
                    </div>
                </div>
            </motion.div>
        </section>
    );
}
