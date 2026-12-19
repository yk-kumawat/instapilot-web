"use client";

import Link from "next/link";
import { useState } from "react";

export default function LandingPage() {
  const [activeCmd, setActiveCmd] = useState<
    "ig_publish_carousel" | "ig_insights_velocity" | "ig_reply_dm"
  >("ig_publish_carousel");

  const commands = {
    ig_publish_carousel: {
      latency: "118ms",
      payload: `{\n  "account_id": "17841405309211844",\n  "media_urls": ["cdn://asset_01.jpg", "cdn://asset_02.jpg"],\n  "caption": "Autonomous drop · 04",\n  "guardrail_check": "passed"\n}`,
      status: "200 OK · Carousel published (id: 17984029184)",
    },
    ig_insights_velocity: {
      latency: "64ms",
      payload: `{\n  "media_id": "17984029184",\n  "window": "last_24h",\n  "metrics": ["reach", "saves", "shares_velocity"]\n}`,
      status: "200 OK · +34.8% engagement velocity detected",
    },
    ig_reply_dm: {
      latency: "92ms",
      payload: `{\n  "thread_id": "dm_9948102",\n  "intent": "pricing_inquiry",\n  "reply": "Sent tailored Enterprise MCP onboarding link."\n}`,
      status: "200 OK · DM dispatched via Graph Messaging API",
    },
  };

  return (
    <div className="min-h-screen bg-insta-primary text-white font-sans antialiased selection:bg-white selection:text-insta-primary flex flex-col">
      {/* TopNavBar */}
      <header className="sticky top-0 w-full z-50 bg-insta-primary/80 backdrop-blur-md border-b border-insta-secondary/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-xl font-extrabold tracking-tight text-white"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-insta-tertiary inline-block" />
            <span>InstaPilot</span>
          </Link>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <Link
              href="#features"
              className="text-white font-semibold hover:text-white transition-colors duration-200"
            >
              Features
            </Link>
            <Link
              href="#mcp-protocol"
              className="text-insta-secondary hover:text-white transition-colors duration-200"
            >
              MCP Protocol
            </Link>
            <Link
              href="#integrations"
              className="text-insta-secondary hover:text-white transition-colors duration-200"
            >
              Integrations
            </Link>
            <Link
              href="#pricing"
              className="text-insta-secondary hover:text-white transition-colors duration-200"
            >
              Pricing
            </Link>
            <Link
              href="#docs"
              className="text-insta-secondary hover:text-white transition-colors duration-200"
            >
              Docs
            </Link>
          </nav>
          <div className="flex items-center gap-4">
            <Link
              href="/login"
              className="text-sm font-medium text-insta-secondary hover:text-white transition-colors duration-200 active:scale-95 transition-transform duration-150"
            >
              Sign In
            </Link>
            <Link
              href="/signup"
              className="btn-crimson px-4 py-2 rounded-lg text-sm font-semibold active:scale-95 transition-transform duration-150 inline-flex items-center justify-center"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section (Center-aligned with Cinematic Particle Nodes Background) */}
        <section className="relative overflow-hidden architectural-grid pt-28 pb-32 lg:pt-40 lg:pb-44 text-center min-h-[70vh] lg:min-h-[85vh]">
          <div aria-hidden="true" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[420px] rounded-full bg-insta-tertiary/10 blur-[140px] pointer-events-none z-0" />
          <div aria-hidden="true" className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-insta-primary to-transparent pointer-events-none z-0" />

          <div className="max-w-5xl mx-auto px-6 lg:px-8 relative z-10 space-y-8 pt-6">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.03] max-w-4xl mx-auto">
              Connect Instagram to the AI Agents You Already Use.
            </h1>
            <p className="text-lg sm:text-xl text-insta-secondary leading-relaxed max-w-2xl mx-auto font-normal">
              Native MCP infrastructure engineered for autonomous publishing,
              real-time audience analytics, and deterministic DM
              workflows—without brittle scrapers or unofficial wrappers.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
              <Link
                href="/login"
                className="btn-crimson px-7 py-3.5 rounded-lg text-sm font-semibold inline-flex items-center gap-2"
              >
                <span>Start Building</span>
                <span
                  className="material-symbols-outlined text-base"
                  data-icon="arrow_forward"
                >
                  arrow_forward
                </span>
              </Link>
              <Link
                href="#docs"
                className="btn-chrome-outline px-7 py-3.5 rounded-lg text-sm font-semibold inline-flex items-center gap-2"
              >
                <span>Read MCP Docs</span>
                <span
                  className="material-symbols-outlined text-base"
                  data-icon="menu_book"
                >
                  menu_book
                </span>
              </Link>
            </div>
          </div>
        </section>

        {/* Capabilities (Dynamic Bento Grid - placed immediately after hero) */}
        <section
          className="py-24 lg:py-32 border-t border-insta-secondary/20"
          id="features"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-2xl mb-16 space-y-4">
              <div className="text-xs font-bold tracking-widest uppercase text-insta-tertiary">
                CAPABILITIES
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
                Engineered for Production Agentic Workflows.
              </h2>
              <p className="text-base text-insta-secondary leading-relaxed">
                Every primitive required to run autonomous Instagram operations
                at scale, wrapped in a clean protocol surface.
              </p>
            </div>

            {/* Asymmetric Bento Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Large Spanning Card: Interactive Terminal Simulation */}
              <div className="lg:col-span-7 glass-card rounded-xl p-6 sm:p-8 flex flex-col justify-between space-y-6 relative overflow-hidden">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-insta-secondary/20 pb-5">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-insta-tertiary crimson-pulse" />
                      <span className="text-xs font-bold tracking-widest uppercase text-insta-secondary">
                        LIVE MCP DISPATCH
                      </span>
                    </div>
                    <h3 className="text-xl font-bold tracking-tight text-white">
                      Native MCP Tooling
                    </h3>
                  </div>
                  <span className="text-xs font-mono text-insta-secondary px-3 py-1 rounded-lg border border-insta-secondary/20 bg-insta-primary/70 self-start sm:self-auto">
                    JSON-RPC 2.0 · SSE
                  </span>
                </div>

                {/* Interactive Tool Selector Tabs */}
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setActiveCmd("ig_publish_carousel")}
                    type="button"
                    className={`terminal-tab px-3 py-1.5 rounded-lg font-mono text-xs font-medium ${activeCmd === "ig_publish_carousel" ? "active" : ""}`}
                  >
                    ig_publish_carousel
                  </button>
                  <button
                    onClick={() => setActiveCmd("ig_insights_velocity")}
                    type="button"
                    className={`terminal-tab px-3 py-1.5 rounded-lg font-mono text-xs font-medium ${activeCmd === "ig_insights_velocity" ? "active" : ""}`}
                  >
                    ig_insights_velocity
                  </button>
                  <button
                    onClick={() => setActiveCmd("ig_reply_dm")}
                    type="button"
                    className={`terminal-tab px-3 py-1.5 rounded-lg font-mono text-xs font-medium ${activeCmd === "ig_reply_dm" ? "active" : ""}`}
                  >
                    ig_reply_dm
                  </button>
                </div>

                {/* Terminal Output Window */}
                <div className="rounded-xl bg-insta-primary/95 border border-insta-secondary/20 p-5 font-mono text-xs space-y-3 shadow-inner">
                  <div className="flex items-center justify-between text-insta-secondary/70 border-b border-insta-secondary/20 pb-2.5">
                    <span>mcp://instapilot.dev/v1/sse</span>
                    <span className="text-insta-tertiary font-semibold">
                      {commands[activeCmd].latency}
                    </span>
                  </div>
                  <div className="space-y-2">
                    <div className="text-insta-secondary">
                      <span className="text-insta-tertiary font-bold">
                        &gt;
                      </span>{" "}
                      tools/call{" "}
                      <span className="text-white font-semibold">
                        {activeCmd}
                      </span>
                    </div>
                    <pre className="text-insta-secondary/85 overflow-x-auto leading-relaxed pl-3 border-l border-insta-tertiary/50 whitespace-pre-wrap">
                      {commands[activeCmd].payload}
                    </pre>
                  </div>
                  <div className="pt-2.5 border-t border-insta-secondary/20 flex items-center justify-between text-insta-secondary">
                    <span className="inline-flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-insta-tertiary" />
                      <span className="text-white">
                        {commands[activeCmd].status}
                      </span>
                    </span>
                  </div>
                </div>

                <p className="text-sm text-insta-secondary leading-relaxed">
                  Zero-boilerplate JSON-RPC tool definitions for reels,
                  carousels, stories, and comment moderation—auto-discovered by
                  any MCP client.
                </p>
              </div>

              {/* Right Column: 2 Smaller Asymmetric Stacked Cards */}
              <div className="lg:col-span-5 flex flex-col gap-6">
                <div className="glass-card rounded-xl p-7 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-lg border border-insta-secondary/20 bg-insta-primary/80 flex items-center justify-center">
                      <span
                        className="material-symbols-outlined text-insta-tertiary text-xl"
                        data-icon="bolt"
                      >
                        bolt
                      </span>
                    </div>
                    <span className="text-xs font-mono text-insta-secondary/70">
                      WEBHOOKS · STREAM
                    </span>
                  </div>
                  <div className="space-y-2.5">
                    <h3 className="text-xl font-bold tracking-tight text-white">
                      Autonomous Content &amp; DM Workflows
                    </h3>
                    <p className="text-sm text-insta-secondary leading-relaxed">
                      Stream real-time webhook events into your agent context so
                      models can qualify leads, answer inquiries, and publish on
                      schedule.
                    </p>
                  </div>
                </div>

                <div className="glass-card rounded-xl p-7 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-lg border border-insta-secondary/20 bg-insta-primary/80 flex items-center justify-center">
                      <span
                        className="material-symbols-outlined text-insta-tertiary text-xl"
                        data-icon="shield_lock"
                      >
                        shield_lock
                      </span>
                    </div>
                    <span className="text-xs font-mono text-insta-secondary/70">
                      QUOTA · HITL
                    </span>
                  </div>
                  <div className="space-y-2.5">
                    <h3 className="text-xl font-bold tracking-tight text-white">
                      Enterprise-Grade Rate &amp; Token Guardrails
                    </h3>
                    <p className="text-sm text-insta-secondary leading-relaxed">
                      Automatic Meta API quota pacing, human-in-the-loop
                      approval gates for sensitive actions, and full audit
                      logging per tool call.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Architecture (How It Works - Asymmetric Editorial Layout) */}
        <section
          className="py-24 lg:py-32 border-t border-insta-secondary/20"
          id="mcp-protocol"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-2xl mb-16 space-y-4">
              <div className="text-xs font-bold tracking-widest uppercase text-insta-tertiary">
                ARCHITECTURE
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
                From OAuth to Autonomous Execution in Three Steps.
              </h2>
              <p className="text-base text-insta-secondary leading-relaxed">
                A deterministic bridge between Meta's official Graph API and any
                MCP-compatible agent runtime.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              {/* Step 01 */}
              <div className="md:col-span-4 glass-card rounded-xl p-8 flex flex-col justify-between space-y-10">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-extrabold tracking-widest text-insta-tertiary">
                    01
                  </span>
                  <span
                    className="material-symbols-outlined text-insta-secondary text-xl"
                    data-icon="link"
                  >
                    link
                  </span>
                </div>
                <div className="space-y-3">
                  <h3 className="text-xl font-bold tracking-tight text-white">
                    Connect Account
                  </h3>
                  <p className="text-sm text-insta-secondary leading-relaxed">
                    Authenticate your Instagram Professional account via
                    official Meta OAuth with granular, revocable permission
                    scopes.
                  </p>
                </div>
              </div>

              {/* Step 02 (Staggered Offset) */}
              <div className="md:col-span-4 md:mt-10 glass-card rounded-xl p-8 flex flex-col justify-between space-y-10">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-extrabold tracking-widest text-insta-tertiary">
                    02
                  </span>
                  <span
                    className="material-symbols-outlined text-insta-secondary text-xl"
                    data-icon="hub"
                  >
                    hub
                  </span>
                </div>
                <div className="space-y-3">
                  <h3 className="text-xl font-bold tracking-tight text-white">
                    Generate MCP Endpoint
                  </h3>
                  <p className="text-sm text-insta-secondary leading-relaxed">
                    Provision a dedicated, encrypted SSE endpoint with typed
                    tool schemas ready for Claude, Cursor, or custom LangGraph
                    agents.
                  </p>
                </div>
              </div>

              {/* Step 03 (Deeper Staggered Offset) */}
              <div className="md:col-span-4 md:mt-20 glass-card rounded-xl p-8 flex flex-col justify-between space-y-10">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-extrabold tracking-widest text-insta-tertiary">
                    03
                  </span>
                  <span
                    className="material-symbols-outlined text-insta-secondary text-xl"
                    data-icon="neurology"
                  >
                    neurology
                  </span>
                </div>
                <div className="space-y-3">
                  <h3 className="text-xl font-bold tracking-tight text-white">
                    Orchestrate Agents
                  </h3>
                  <p className="text-sm text-insta-secondary leading-relaxed">
                    Let your agents schedule carousels, analyze engagement
                    velocity, and triage DM conversations with built-in rate
                    guardrails.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-28 lg:py-36 border-t border-insta-secondary/20 relative overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[260px] rounded-full bg-insta-tertiary/10 blur-[120px] pointer-events-none"
          />
          <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center space-y-8 relative z-10">
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.06]">
              Deploy Your First Instagram MCP Endpoint Today.
            </h2>
            <p className="text-base sm:text-lg text-insta-secondary max-w-2xl mx-auto leading-relaxed">
              Connect an account in under sixty seconds and give your AI agents
              structured, reliable access to Instagram.
            </p>
            <div className="pt-2">
              <Link
                href="/login"
                className="btn-crimson px-8 py-4 rounded-lg text-sm font-semibold inline-flex items-center gap-2.5"
              >
                <span>Get Started</span>
                <span
                  className="material-symbols-outlined text-base"
                  data-icon="arrow_forward"
                >
                  arrow_forward
                </span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-insta-secondary/20 bg-insta-primary">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5 text-lg font-bold text-white">
            <span className="w-2 h-2 rounded-full bg-insta-tertiary inline-block" />
            <span>InstaPilot</span>
          </div>
          <nav className="flex flex-wrap items-center justify-center gap-6 text-sm">
            <Link
              href="#documentation"
              className="text-insta-secondary hover:text-white transition-colors duration-200"
            >
              Documentation
            </Link>
            <Link
              href="#privacy"
              className="text-insta-secondary hover:text-white transition-colors duration-200"
            >
              Privacy Policy
            </Link>
            <Link
              href="#terms"
              className="text-insta-secondary hover:text-white transition-colors duration-200"
            >
              Terms of Service
            </Link>
            <Link
              href="#status"
              className="text-insta-secondary hover:text-white transition-colors duration-200"
            >
              Status
            </Link>
            <Link
              href="#contact"
              className="text-insta-secondary hover:text-white transition-colors duration-200"
            >
              Contact
            </Link>
          </nav>
          <p className="text-sm text-insta-secondary">
            © 2025 InstaPilot. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Font and Icon imports */}
      <link href="https://fonts.googleapis.com" rel="preconnect" />
      <link
        href="https://fonts.gstatic.com"
        rel="preconnect"
        crossOrigin="anonymous"
      />
      <link href="https://fonts.googleapis.com" rel="preconnect" />
      <link
        href="https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap"
        rel="stylesheet"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
        rel="stylesheet"
      />
    </div>
  );
}
