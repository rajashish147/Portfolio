"use client";

import { ReactNode } from "react";
import { motion, HTMLMotionProps } from "framer-motion";

interface GlassCardProps extends Omit<HTMLMotionProps<"div">, "children"> {
    children: ReactNode;
    className?: string;
    hover?: boolean;
    glow?: boolean;
}

export default function GlassCard({
    children,
    className = "",
    hover = true,
    glow = false,
    ...props
}: GlassCardProps) {
    return (
        <motion.div
            className={`
        glass rounded-2xl p-6
        ${hover ? "transition-all duration-300 hover:border-border-hover hover:bg-surface-hover" : ""}
        ${glow ? "hover:shadow-[0_0_30px_rgba(99,102,241,0.08)]" : ""}
        ${className}
      `}
            {...props}
        >
            {children}
        </motion.div>
    );
}
