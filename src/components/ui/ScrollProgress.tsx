"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 80,
        damping: 30,
        restDelta: 0.001,
    });

    return (
        <motion.div
            className="fixed top-0 left-0 right-0 z-[100] h-[2px] origin-left"
            style={{
                scaleX,
                background:
                    "linear-gradient(90deg, #6366f1, #818cf8, #a78bfa)",
            }}
        />
    );
}
