"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";

interface SectionWrapperProps {
    children: ReactNode;
    id: string;
    className?: string;
}

export default function SectionWrapper({
    children,
    id,
    className = "",
}: SectionWrapperProps) {
    return (
        <section
            id={id}
            className={`section-padding px-4 sm:px-6 lg:px-8 ${className}`}
        >
            <motion.div
                className="mx-auto max-w-6xl"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, ease: "easeOut" }}
            >
                {children}
            </motion.div>
        </section>
    );
}
