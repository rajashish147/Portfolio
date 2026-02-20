"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import { ArrowDown, Briefcase, Download, Github, Linkedin } from "lucide-react";

export default function Hero() {
    return (
        <section
            id="hero"
            className="relative flex min-h-screen items-center justify-center px-4 sm:px-6 lg:px-8"
        >
            <div className="mx-auto max-w-4xl text-center">
                {/* Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-glass px-4 py-1.5 text-xs font-medium text-muted"
                >
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Open to Android, Backend &amp; Full-Stack roles
                </motion.div>

                {/* Name */}
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
                >
                    <span className="text-foreground">Ashish</span>{" "}
                    <span className="text-gradient">Raj</span>
                </motion.h1>

                {/* Title */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="mt-4 text-lg font-medium text-accent-light sm:text-xl"
                >
                    Android &amp; Backend Engineer
                </motion.p>

                {/* Tagline */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
                >
                    I build production-safe mobile systems with deterministic backend
                    architecture. Kotlin · MERN · Supabase · PostgreSQL · Clean Architecture.
                </motion.p>

                {/* CTAs */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
                >
                    <Button
                        href="#fieldtrack"
                        variant="primary"
                        icon={<Briefcase size={16} />}
                    >
                        View FieldTrack
                    </Button>
                    <Button
                        href="/Ashish_Raj_Resume.pdf"
                        variant="secondary"
                        icon={<Download size={16} />}
                    >
                        Download Resume
                    </Button>
                    <Button href="#contact" variant="ghost">
                        Contact
                    </Button>
                </motion.div>

                {/* Social links */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="mt-6 flex items-center justify-center gap-4"
                >
                    <a
                        href="https://github.com/rajashish147"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
                    >
                        <Github size={16} />
                        GitHub
                    </a>
                    <span className="text-border">·</span>
                    <a
                        href="https://www.linkedin.com/in/ashish147/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
                    >
                        <Linkedin size={16} />
                        LinkedIn
                    </a>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2, duration: 0.8 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2"
            >
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                    <ArrowDown size={20} className="text-muted" />
                </motion.div>
            </motion.div>
        </section>
    );
}
