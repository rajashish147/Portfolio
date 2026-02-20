import { Download } from "lucide-react";

export default function Footer() {
    return (
        <footer className="border-t border-border px-4 py-8 sm:px-6 lg:px-8">
            <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
                <p className="text-sm text-muted">
                    &copy; {new Date().getFullYear()} Ashish Raj. Built with precision.
                </p>
                <div className="flex items-center gap-5">
                    <a
                        href="/Ashish_Raj_Resume.pdf"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-accent transition-colors hover:text-accent-light"
                    >
                        <Download size={12} />
                        Resume
                    </a>
                    <a
                        href="https://github.com/rajashish147"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-muted transition-colors hover:text-foreground"
                    >
                        GitHub
                    </a>
                    <a
                        href="https://www.linkedin.com/in/ashish147/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-muted transition-colors hover:text-foreground"
                    >
                        LinkedIn
                    </a>
                    <a
                        href="mailto:rajashish147@gmail.com"
                        className="text-xs text-muted transition-colors hover:text-foreground"
                    >
                        Email
                    </a>
                </div>
            </div>
        </footer>
    );
}
