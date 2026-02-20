"use client";

import SectionWrapper from "@/components/ui/SectionWrapper";
import GlassCard from "@/components/ui/GlassCard";
import { motion } from "framer-motion";
import {
    Shield,
    Database,
    Smartphone,
    RefreshCw,
    Lock,
    Server,
    AlertTriangle,
    CheckCircle2,
    Layers,
    Cpu,
    BarChart3,
    Zap,
} from "lucide-react";

/* ── Metrics ─────────────────────────────── */
const metrics = [
    { value: "100–200", label: "Field users supported", icon: <BarChart3 size={16} /> },
    { value: "2,000+", label: "GPS writes/day capacity", icon: <Database size={16} /> },
    { value: "5-layer", label: "Sync safety net", icon: <Shield size={16} /> },
    { value: "0", label: "Data loss incidents by design", icon: <Zap size={16} /> },
];

/* ── Key Engineering Decisions ───────────── */
const engineeringDecisions = [
    {
        decision: "Server as single source of truth",
        why: "Client state is treated as a cache. All session and attendance state is resolved server-side, preventing split-brain issues.",
    },
    {
        decision: "Immutable attendance sessions",
        why: "Once closed, a session cannot be mutated by any role. This guarantees audit-safe records and prevents retroactive tampering.",
    },
    {
        decision: "SECURITY DEFINER RPC usage",
        why: "check_in, check_out, and get_open_session execute with elevated privileges, ensuring clients cannot bypass session integrity constraints.",
    },
    {
        decision: "Strict RLS enforcement",
        why: "Every table query is gated by Row Level Security policies. No client — admin or employee — can access data outside their authorized scope.",
    },
    {
        decision: "Cancellation-proof sync scope",
        why: "SupervisorJob isolates sync coroutines from ViewModel lifecycle. Activity destruction or process death cannot cancel an in-flight sync.",
    },
    {
        decision: "TokenAuthenticator locking",
        why: "Concurrent token refresh requests are serialized. Prevents auth race conditions during parallel API calls after token expiry.",
    },
];

/* ── Architecture blocks ─────────────────── */
const archBlocks = [
    {
        icon: <Smartphone size={18} />,
        title: "Android Client (Kotlin + MVVM)",
        points: [
            "Single APK serving Admin + Employee via role-based access control",
            "Clean Architecture with strict separation of UI, domain, and data layers",
            "Repository pattern for all data operations with dependency injection",
            "Lifecycle-aware components preventing memory leaks and state corruption",
            "Foreground service for continuous GPS collection at 30-second intervals",
        ],
    },
    {
        icon: <Server size={18} />,
        title: "Supabase Backend",
        points: [
            "Email authentication abstracted through managed profiles table",
            "SECURITY DEFINER RPCs enforcing session state transitions server-side",
            "Typed SQLSTATE error codes for deterministic client-side error handling",
            "Server as single source of truth — no client-side session mutations",
        ],
    },
    {
        icon: <Shield size={18} />,
        title: "Row Level Security (RLS)",
        points: [
            "Per-user data isolation enforced at the PostgreSQL policy layer",
            "Admin operations scoped through role-based policy checks",
            "No client-side trust — every read and write is RLS-gated",
            "Policies on attendance_sessions, locations, and profiles tables",
        ],
    },
    {
        icon: <RefreshCw size={18} />,
        title: "Deterministic Sync Architecture",
        points: [
            "GPS points batched in Room DB, synced to Supabase in controlled intervals",
            "Idempotent sync mechanism — duplicate writes are eliminated server-side",
            "SupervisorJob scope survives ViewModel destruction and activity recreation",
            "5-layer safety net: lifecycle isolation → auth validation → dedup → retry → final-sync",
        ],
    },
];

/* ── Checkout hardening ──────────────────── */
const checkoutChallenges = [
    {
        icon: <AlertTriangle size={16} />,
        challenge: "Lifecycle Cancellation",
        solution:
            "SupervisorJob decouples sync from ViewModel. Activity destruction cannot interrupt checkout. How was this achieved? By isolating the sync scope from Android's component lifecycle entirely.",
    },
    {
        icon: <Lock size={16} />,
        challenge: "Token Invalidation Mid-Checkout",
        solution:
            "Auth token is validated pre-sync. On expiry, a locked refresh is attempted. If refresh fails, checkout halts with a recoverable error — data is never silently dropped.",
    },
    {
        icon: <Database size={16} />,
        challenge: "Duplicate Sync Writes",
        solution:
            "Each location batch carries deterministic identifiers. The server deduplicates on insert. Result: idempotent sync that can be retried safely any number of times.",
    },
    {
        icon: <Layers size={16} />,
        challenge: "Partial Checkout (Inconsistent State)",
        solution:
            "Two-phase checkout: final sync must complete before session-close RPC fires. If sync fails, session stays open. No partial closures. No data loss.",
    },
];

/* ── Security decisions ──────────────────── */
const securityDecisions = [
    "SecureLoggingInterceptor strips all sensitive fields — headers, tokens, request bodies — even in debug builds.",
    "No direct queries to auth.users. All user data flows through a managed profiles table with RLS.",
    "SECURITY DEFINER functions prevent clients from manipulating session state outside defined RPCs.",
    "Immutable sessions: once closed, no mutation is permitted by any role at any access level.",
    "Admin force-checkout is auditable — actor, action, and timestamp are persisted for compliance.",
];

/* ── Lessons ─────────────────────────────── */
const lessons = [
    "Background sync is an architectural discipline, not a feature. Without lifecycle isolation and cancellation safety, data loss is inevitable.",
    "RLS is the last line of defense. Client-side checks are convenience; server-side policies are the requirement.",
    "Idempotency isn't optional for sync systems. Without it, every retry is a potential data corruption vector.",
    "Production code must assume failure at every boundary — network, auth, lifecycle, and user behavior.",
];

export default function FieldTrack() {
    return (
        <SectionWrapper id="fieldtrack">
            {/* Header */}
            <div className="mb-4 text-sm font-medium uppercase tracking-widest text-accent">
                Flagship Case Study
            </div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                FieldTrack
            </h2>
            <p className="mt-2 text-lg text-accent-light">
                Workforce Tracking &amp; Attendance System
            </p>
            <p className="mt-2 text-sm text-muted">
                <span className="font-medium text-foreground/70">Role:</span> Sole Developer &nbsp;·&nbsp;
                <span className="font-medium text-foreground/70">Stack:</span> Kotlin, MVVM, Supabase, PostgreSQL, Room, RLS
            </p>
            <a
                href="https://github.com/rajashish147/FieldTrack"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-medium text-accent transition-colors hover:border-accent/30 hover:bg-surface-hover"
            >
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>
                View on GitHub
            </a>

            {/* ── Problem → Constraints → Challenges → Solution → Impact ── */}
            <div className="mt-8 space-y-4">
                {/* Problem */}
                <GlassCard hover={false}>
                    <h3 className="flex items-center gap-2 text-base font-semibold">
                        <Cpu size={16} className="text-accent" />
                        Problem
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                        Field workforce management demands real-time location awareness,
                        tamper-proof attendance records, and zero data loss — all running
                        on unreliable mobile networks where the app lifecycle is
                        unpredictable and users operate across multiple roles.
                    </p>
                </GlassCard>

                {/* Constraints */}
                <GlassCard hover={false}>
                    <h3 className="flex items-center gap-2 text-base font-semibold">
                        <AlertTriangle size={16} className="text-amber-400" />
                        Constraints
                    </h3>
                    <ul className="mt-2 space-y-1.5 text-sm text-muted">
                        <li className="flex items-start gap-2"><span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-amber-400/60" />Solo developer — no team to catch integration issues</li>
                        <li className="flex items-start gap-2"><span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-amber-400/60" />Unreliable mobile networks — sync must tolerate intermittent connectivity</li>
                        <li className="flex items-start gap-2"><span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-amber-400/60" />Multi-role access — admin and employee share the same APK</li>
                        <li className="flex items-start gap-2"><span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-amber-400/60" />Android lifecycle — background work can be killed at any time</li>
                    </ul>
                </GlassCard>

                {/* Technical Challenges */}
                <GlassCard hover={false}>
                    <h3 className="flex items-center gap-2 text-base font-semibold">
                        <Zap size={16} className="text-orange-400" />
                        Technical Challenges
                    </h3>
                    <ul className="mt-2 space-y-1.5 text-sm text-muted">
                        <li className="flex items-start gap-2"><span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-orange-400/60" />Preventing data loss when Android kills the process during sync</li>
                        <li className="flex items-start gap-2"><span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-orange-400/60" />Eliminating auth race conditions when tokens expire mid-checkout</li>
                        <li className="flex items-start gap-2"><span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-orange-400/60" />Enforcing data isolation across roles without building two separate apps</li>
                        <li className="flex items-start gap-2"><span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-orange-400/60" />Designing idempotent sync that is safe to retry indefinitely</li>
                    </ul>
                </GlassCard>
            </div>

            {/* ── Engineering Metrics ── */}
            <h3 className="mt-14 text-xl font-bold">Engineering Metrics</h3>
            <div className="mt-6 grid gap-4 grid-cols-2 lg:grid-cols-4">
                {metrics.map((m, i) => (
                    <GlassCard
                        key={m.label}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: i * 0.08 }}
                        className="text-center"
                    >
                        <div className="mx-auto mb-2 inline-flex rounded-lg bg-accent/10 p-2 text-accent">
                            {m.icon}
                        </div>
                        <p className="text-2xl font-bold text-foreground">{m.value}</p>
                        <p className="mt-1 text-xs text-muted">{m.label}</p>
                    </GlassCard>
                ))}
            </div>

            {/* ── Solution Architecture ── */}
            <h3 className="mt-14 text-xl font-bold">Solution Architecture</h3>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
                {archBlocks.map((block, i) => (
                    <GlassCard
                        key={block.title}
                        glow
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: i * 0.1 }}
                    >
                        <div className="mb-3 flex items-center gap-2">
                            <span className="inline-flex rounded-lg bg-accent/10 p-2 text-accent">
                                {block.icon}
                            </span>
                            <h4 className="text-sm font-semibold">{block.title}</h4>
                        </div>
                        <ul className="space-y-2">
                            {block.points.map((p) => (
                                <li
                                    key={p}
                                    className="flex items-start gap-2 text-sm text-muted"
                                >
                                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent/60" />
                                    {p}
                                </li>
                            ))}
                        </ul>
                    </GlassCard>
                ))}
            </div>

            {/* Architecture Diagram Placeholder */}
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="mt-8 flex items-center justify-center rounded-2xl border border-dashed border-border p-12"
            >
                <div className="text-center">
                    <Layers size={32} className="mx-auto mb-3 text-muted" />
                    <p className="text-sm text-muted">Architecture Diagram</p>
                    <p className="mt-1 text-xs text-muted/60">
                        Client → Room DB → Batch Sync → Supabase → PostgreSQL (RLS)
                    </p>
                </div>
            </motion.div>

            {/* ── Checkout Hardening ── */}
            <h3 className="mt-14 text-xl font-bold">Checkout Hardening</h3>
            <p className="mt-2 text-sm text-muted">
                The checkout flow is the most critical path. If it fails silently,
                location data is lost and sessions become inconsistent.
            </p>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
                {checkoutChallenges.map((c, i) => (
                    <GlassCard
                        key={c.challenge}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: i * 0.08 }}
                    >
                        <div className="mb-2 flex items-center gap-2 text-amber-400">
                            {c.icon}
                            <span className="text-xs font-semibold uppercase tracking-wider">
                                {c.challenge}
                            </span>
                        </div>
                        <p className="text-sm leading-relaxed text-muted">{c.solution}</p>
                    </GlassCard>
                ))}
            </div>

            {/* ── Key Engineering Decisions ── */}
            <h3 className="mt-14 text-xl font-bold">Key Engineering Decisions</h3>
            <div className="mt-6 grid gap-3 md:grid-cols-2">
                {engineeringDecisions.map((d, i) => (
                    <GlassCard
                        key={d.decision}
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.35, delay: i * 0.06 }}
                        className="border-l-2 border-l-accent/40"
                    >
                        <h4 className="text-sm font-semibold text-foreground">
                            {d.decision}
                        </h4>
                        <p className="mt-1.5 text-xs leading-relaxed text-muted">
                            {d.why}
                        </p>
                    </GlassCard>
                ))}
            </div>

            {/* ── Security Decisions ── */}
            <h3 className="mt-14 text-xl font-bold">Security Decisions</h3>
            <GlassCard className="mt-6" hover={false}>
                <ul className="space-y-3">
                    {securityDecisions.map((d, i) => (
                        <motion.li
                            key={i}
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.3, delay: i * 0.06 }}
                            className="flex items-start gap-3 text-sm text-muted"
                        >
                            <CheckCircle2
                                size={14}
                                className="mt-0.5 shrink-0 text-emerald-400"
                            />
                            {d}
                        </motion.li>
                    ))}
                </ul>
            </GlassCard>

            {/* ── Database Structure ── */}
            <h3 className="mt-14 text-xl font-bold">Database Structure</h3>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {[
                    {
                        table: "attendance_sessions",
                        cols: [
                            "id (UUID, PK)",
                            "user_id (FK → profiles)",
                            "check_in_time",
                            "check_out_time",
                            "status (open | closed)",
                            "closed_by (self | admin)",
                        ],
                    },
                    {
                        table: "locations",
                        cols: [
                            "id (UUID, PK)",
                            "user_id (FK → profiles)",
                            "latitude, longitude",
                            "accuracy",
                            "recorded_at",
                            "synced_at",
                            "session_id (planned FK)",
                        ],
                    },
                    {
                        table: "profiles (users)",
                        cols: [
                            "id (UUID, PK)",
                            "auth_user_id (FK → auth.users)",
                            "email",
                            "full_name",
                            "role (admin | employee)",
                            "created_at",
                        ],
                    },
                ].map((t, i) => (
                    <GlassCard
                        key={t.table}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: i * 0.1 }}
                    >
                        <h4 className="mb-3 text-sm font-bold text-accent">
                            {t.table}
                        </h4>
                        <ul className="space-y-1.5">
                            {t.cols.map((c) => (
                                <li key={c} className="text-xs text-muted font-mono">
                                    {c}
                                </li>
                            ))}
                        </ul>
                    </GlassCard>
                ))}
            </div>

            {/* App Screenshots */}
            <h3 className="mt-14 text-xl font-bold">App Screenshots</h3>
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="mt-6 grid gap-4 sm:grid-cols-3"
            >
                {[
                    { src: "/screenshots/employee-checkin.jpg", label: "Employee Check-in" },
                    { src: "/screenshots/live-tracking.jpg", label: "Live Location Tracking" },
                    { src: "/screenshots/admin-dashboard.jpg", label: "Admin Dashboard" },
                ].map((screenshot) => (
                    <div
                        key={screenshot.label}
                        className="group relative overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-300 hover:border-border-hover hover:shadow-lg hover:shadow-accent/5"
                    >
                        <img
                            src={screenshot.src}
                            alt={`FieldTrack — ${screenshot.label}`}
                            className="w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                            loading="lazy"
                        />
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent px-4 py-3">
                            <p className="text-xs font-medium text-white">{screenshot.label}</p>
                        </div>
                    </div>
                ))}
            </motion.div>

            {/* ── Impact ── */}
            <h3 className="mt-14 text-xl font-bold">Impact</h3>
            <GlassCard className="mt-6" hover={false}>
                <ul className="space-y-2 text-sm text-muted">
                    <li className="flex items-start gap-2"><CheckCircle2 size={14} className="mt-0.5 shrink-0 text-emerald-400" />Architected a system capable of scaling to 100–200 field users with zero architectural changes</li>
                    <li className="flex items-start gap-2"><CheckCircle2 size={14} className="mt-0.5 shrink-0 text-emerald-400" />Eliminated auth race conditions during checkout through TokenAuthenticator locking</li>
                    <li className="flex items-start gap-2"><CheckCircle2 size={14} className="mt-0.5 shrink-0 text-emerald-400" />Reduced potential duplicate writes to zero via idempotent sync with server-side deduplication</li>
                    <li className="flex items-start gap-2"><CheckCircle2 size={14} className="mt-0.5 shrink-0 text-emerald-400" />Built audit-safe attendance records — immutable, timestamped, role-attributed</li>
                    <li className="flex items-start gap-2"><CheckCircle2 size={14} className="mt-0.5 shrink-0 text-emerald-400" />Demonstrated enterprise-grade thinking in a solo-built project — architecture, security, reliability</li>
                </ul>
            </GlassCard>

            {/* ── Lessons Learned ── */}
            <h3 className="mt-14 text-xl font-bold">Lessons Learned</h3>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
                {lessons.map((l, i) => (
                    <GlassCard
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: i * 0.08 }}
                        className="border-l-2 border-l-accent/40"
                    >
                        <p className="text-sm leading-relaxed text-muted">{l}</p>
                    </GlassCard>
                ))}
            </div>
        </SectionWrapper>
    );
}
