"use client";

import { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children: ReactNode;
    variant?: Variant;
    href?: string;
    icon?: ReactNode;
    className?: string;
}

const variants: Record<Variant, string> = {
    primary:
        "bg-accent text-white hover:bg-accent-light shadow-lg shadow-accent/20 hover:shadow-accent/30",
    secondary:
        "glass text-foreground hover:bg-surface-hover hover:border-border-hover",
    ghost:
        "text-muted hover:text-foreground hover:bg-surface-hover",
};

export default function Button({
    children,
    variant = "primary",
    href,
    icon,
    className = "",
    ...props
}: ButtonProps) {
    const classes = `
    inline-flex items-center justify-center gap-2
    px-6 py-3 rounded-xl font-medium text-sm
    transition-all duration-300 cursor-pointer
    focus:outline-none focus:ring-2 focus:ring-accent/50 focus:ring-offset-2 focus:ring-offset-background
    disabled:opacity-50 disabled:cursor-not-allowed
    ${variants[variant]}
    ${className}
  `;

    if (href) {
        return (
            <a href={href} className={classes} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener noreferrer" : undefined}>
                {icon}
                {children}
            </a>
        );
    }

    return (
        <button className={classes} {...props}>
            {icon}
            {children}
        </button>
    );
}
