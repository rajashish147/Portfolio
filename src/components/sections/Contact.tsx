"use client";

import { useState, FormEvent } from "react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import GlassCard from "@/components/ui/GlassCard";
import Button from "@/components/ui/Button";
import { Mail, Github, Linkedin, Send, Instagram } from "lucide-react";

const socials = [
    {
        icon: <Github size={18} />,
        label: "GitHub",
        href: "https://github.com/rajashish147",
        sub: "github.com/rajashish147",
    },
    {
        icon: <Linkedin size={18} />,
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/ashish147/",
        sub: "linkedin.com/in/ashish147",
    },
    {
        icon: <Mail size={18} />,
        label: "Email",
        href: "mailto:rajashish147@gmail.com",
        sub: "rajashish147@gmail.com",
    },
    {
        icon: <Instagram size={18} />,
        label: "Instagram",
        href: "https://instagram.com/rajashish147",
        sub: "@rajashish147",
    },
    {
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4l11.733 16h4.267l-11.733 -16z" /><path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" /></svg>
        ),
        label: "X (Twitter)",
        href: "https://x.com/Pyaracetamollll",
        sub: "@Pyaracetamollll",
    },
];

export default function Contact() {
    const [formState, setFormState] = useState({
        name: "",
        email: "",
        message: "",
    });

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        const mailto = `mailto:rajashish147@gmail.com?subject=Portfolio Contact from ${formState.name}&body=${encodeURIComponent(formState.message)}`;
        window.open(mailto, "_blank");
    };

    return (
        <SectionWrapper id="contact">
            <div className="mb-4 text-sm font-medium uppercase tracking-widest text-accent">
                Contact
            </div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Let&apos;s <span className="text-gradient">Connect</span>
            </h2>
            <p className="mt-4 max-w-2xl text-base text-muted">
                Interested in collaboration, have a role to discuss, or want to talk
                architecture? Reach out.
            </p>

            <div className="mt-10 grid gap-8 lg:grid-cols-5">
                {/* Form */}
                <GlassCard className="lg:col-span-3" hover={false}>
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label
                                htmlFor="contact-name"
                                className="mb-1.5 block text-sm font-medium text-foreground"
                            >
                                Name
                            </label>
                            <input
                                id="contact-name"
                                type="text"
                                required
                                value={formState.name}
                                onChange={(e) =>
                                    setFormState({ ...formState, name: e.target.value })
                                }
                                className="w-full rounded-xl border border-border bg-surface px-4 py-2.5 text-sm text-foreground placeholder:text-muted/50 focus:border-accent/50 focus:outline-none focus:ring-1 focus:ring-accent/30 transition-colors"
                                placeholder="Your name"
                            />
                        </div>
                        <div>
                            <label
                                htmlFor="contact-email"
                                className="mb-1.5 block text-sm font-medium text-foreground"
                            >
                                Email
                            </label>
                            <input
                                id="contact-email"
                                type="email"
                                required
                                value={formState.email}
                                onChange={(e) =>
                                    setFormState({ ...formState, email: e.target.value })
                                }
                                className="w-full rounded-xl border border-border bg-surface px-4 py-2.5 text-sm text-foreground placeholder:text-muted/50 focus:border-accent/50 focus:outline-none focus:ring-1 focus:ring-accent/30 transition-colors"
                                placeholder="you@example.com"
                            />
                        </div>
                        <div>
                            <label
                                htmlFor="contact-message"
                                className="mb-1.5 block text-sm font-medium text-foreground"
                            >
                                Message
                            </label>
                            <textarea
                                id="contact-message"
                                required
                                rows={4}
                                value={formState.message}
                                onChange={(e) =>
                                    setFormState({ ...formState, message: e.target.value })
                                }
                                className="w-full resize-none rounded-xl border border-border bg-surface px-4 py-2.5 text-sm text-foreground placeholder:text-muted/50 focus:border-accent/50 focus:outline-none focus:ring-1 focus:ring-accent/30 transition-colors"
                                placeholder="What would you like to discuss?"
                            />
                        </div>
                        <Button type="submit" icon={<Send size={14} />}>
                            Send Message
                        </Button>
                    </form>
                </GlassCard>

                {/* Socials */}
                <div className="flex flex-col gap-3 lg:col-span-2">
                    {socials.map((s) => (
                        <a
                            key={s.label}
                            href={s.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="glass flex items-center gap-4 rounded-xl px-5 py-3.5 transition-all duration-300 hover:border-border-hover hover:bg-surface-hover group"
                        >
                            <span className="inline-flex rounded-lg bg-accent/10 p-2.5 text-accent transition-colors group-hover:bg-accent/20">
                                {s.icon}
                            </span>
                            <div>
                                <p className="text-sm font-semibold text-foreground">
                                    {s.label}
                                </p>
                                <p className="text-xs text-muted">{s.sub}</p>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </SectionWrapper>
    );
}
