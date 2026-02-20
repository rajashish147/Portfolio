"use client";

import SectionWrapper from "@/components/ui/SectionWrapper";
import GlassCard from "@/components/ui/GlassCard";
import { Briefcase, MapPin, Building2, Rocket, Globe } from "lucide-react";

const items = [
    { icon: <Briefcase size={16} />, label: "Android Developer roles" },
    { icon: <Briefcase size={16} />, label: "Backend Developer roles" },
    { icon: <Briefcase size={16} />, label: "Full-Stack Developer roles" },
    { icon: <Building2 size={16} />, label: "Product-based companies" },
    { icon: <Rocket size={16} />, label: "Early-stage startups & SaaS" },
    { icon: <MapPin size={16} />, label: "Open to relocation or remote" },
];

export default function CurrentlySeeking() {
    return (
        <SectionWrapper id="seeking">
            <div className="mb-4 text-sm font-medium uppercase tracking-widest text-accent">
                Availability
            </div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Currently <span className="text-gradient">Seeking</span>
            </h2>

            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((item, i) => (
                    <GlassCard
                        key={item.label}
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.35, delay: i * 0.06 }}
                        className="flex items-center gap-3 py-4"
                    >
                        <span className="text-accent">{item.icon}</span>
                        <p className="text-sm font-medium text-foreground/80">
                            {item.label}
                        </p>
                    </GlassCard>
                ))}
            </div>
        </SectionWrapper>
    );
}
