"use client";

import { authClient } from "@/lib/auth/client";
import { Suspense, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";

type InstagramAccount = {
  id: string;
  instagram_user_id: string;
  username: string;
  profile_picture_url: string | null;
  status: "connected" | "disconnected";
  token_expires_at: string | null;
  created_at: string;
  updated_at: string;
};

type InstagramAccountsResponse = {
  success: boolean;
  accounts: InstagramAccount[];
  error?: string;
};

type InstagramConnectResponse = {
  success: boolean;
  authorization_url: string;
  error?: string;
};

function DashboardContent() {
  const router = useRouter();
  const { data: session, isPending: sessionLoading } = authClient.useSession();
  const [copyStatus, setCopyStatus] = useState<"copy" | "check">("copy");
  const [copyText, setCopyText] = useState("Copy");
  const [loggingOut, setLoggingOut] = useState(false);
  const [accounts, setAccounts] = useState<InstagramAccount[]>([]);
  const [accountsLoading, setAccountsLoading] = useState(true);
  const [accountsError, setAccountsError] = useState("");
  const [instagramMessage, setInstagramMessage] = useState("");
  const [connectingInstagram, setConnectingInstagram] = useState(false);
  const searchParams = useSearchParams();

  const fetchInstagramAccounts = async () => {
    setAccountsLoading(true);
    setAccountsError("");

    try {
      const response = await fetch("/api/instagram/accounts", {
        method: "GET",
        credentials: "include",
        cache: "no-store",
      });

      const data = (await response.json()) as InstagramAccountsResponse;

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Unable to load Instagram accounts.");
      }

      setAccounts(data.accounts);
    } catch (error) {
      console.error("Instagram accounts loading error:", error);
      setAccountsError(
        error instanceof Error
          ? error.message
          : "Unable to load Instagram accounts.",
      );
    } finally {
      setAccountsLoading(false);
    }
  };

  useEffect(() => {
    const status = searchParams.get("instagram");
    const accountCount = searchParams.get("accounts");

    const loadAccounts = () => {
      void fetchInstagramAccounts();
    };

    if (!status) {
      loadAccounts();
      return;
    }

    const messages: Record<string, string> = {
      connected: `Instagram connected successfully${accountCount ? ` (${accountCount} account${accountCount === "1" ? "" : "s"})` : ""}.`,
      denied: "Instagram authorization was cancelled or denied.",
      invalid_state:
        "Instagram authorization expired or was invalid. Please try again.",
      no_accounts: "No eligible Instagram accounts were found.",
      account_in_use:
        "One or more Instagram accounts are already connected to another InstaPilot user.",
      failed: "Instagram connection failed. Please try again.",
    };

    const message =
      messages[status] ??
      "An unexpected Instagram connection result was received.";

    const timer = window.setTimeout(() => {
      setInstagramMessage(message);

      if (status === "connected") {
        loadAccounts();
      }
    }, 0);

    window.history.replaceState({}, "", "/dashboard");

    return () => window.clearTimeout(timer);
  }, [searchParams]);

  const handleConnectInstagram = async () => {
    setConnectingInstagram(true);
    setAccountsError("");

    try {
      const response = await fetch("/api/instagram/connect", {
        method: "POST",
        credentials: "include",
      });

      const data = (await response.json()) as InstagramConnectResponse;

      if (!response.ok || !data.success || !data.authorization_url) {
        throw new Error(data.error || "Unable to connect Instagram.");
      }

      window.location.href = data.authorization_url;
    } catch (error) {
      console.error("Instagram connection error:", error);

      setAccountsError(
        error instanceof Error
          ? error.message
          : "Unable to initiate Instagram connection.",
      );

      setConnectingInstagram(false);
    }
  };

  const handleLogout = async () => {
    setLoggingOut(true);

    try {
      const { error } = await authClient.signOut();

      if (error) {
        console.error("Logout failed:", error);
        setLoggingOut(false);
        return;
      }

      router.push("/");
    } catch (error) {
      console.error("Logout error:", error);
      setLoggingOut(false);
    }
  };

  const copyMcpEndpoint = () => {
    const endpoint = "mcp://instapilot.dev/v1/sse";
    navigator.clipboard.writeText(endpoint).then(() => {
      setCopyStatus("check");
      setCopyText("Copied");
      setTimeout(() => {
        setCopyStatus("copy");
        setCopyText("Copy");
      }, 2000);
    });
  };

  return (
    <div className="bg-[#080808] text-[#CDCBCA] antialiased min-h-screen flex font-sans">
      {/* Persistent Left Sidebar */}
      <aside className="hidden md:flex flex-col justify-between h-screen w-64 bg-[#121212] border-r border-[#262626] p-4 sticky top-0 shrink-0">
        <div className="flex flex-col gap-6">
          {/* Brand Mark */}
          <Link href="/" className="flex items-center gap-3 px-2 py-1">
            <div className="w-8 h-8 rounded-lg bg-[#191919] border border-[#262626] flex items-center justify-center shrink-0">
              <span className="w-3 h-3 rounded-full bg-[#D41514] block"></span>
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold tracking-tight text-[#CDCBCA] leading-tight">
                InstaPilot
              </span>
              <span className="text-xs text-[#8A8887] font-medium">
                Instagram MCP
              </span>
            </div>
          </Link>

          {/* Navigation Items */}
          <nav aria-label="Main Navigation" className="flex flex-col gap-1">
            <Link
              href="/dashboard"
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-[#191919] text-[#CDCBCA] font-semibold text-sm transition-colors duration-200 border border-[#262626]"
            >
              <span className="material-symbols-outlined text-[#D41514] text-[20px]">
                dashboard
              </span>
              <span>Dashboard</span>
            </Link>
            <Link
              href="/dashboard/access"
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-[#8A8887] hover:text-[#CDCBCA] hover:bg-[#191919] text-sm font-medium transition-colors duration-200"
            >
              <span className="material-symbols-outlined text-[20px]">key</span>
              <span>MCP Access</span>
            </Link>
            <Link
              href="/dashboard/settings"
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-[#8A8887] hover:text-[#CDCBCA] hover:bg-[#191919] text-sm font-medium transition-colors duration-200"
            >
              <span className="material-symbols-outlined text-[20px]">
                settings
              </span>
              <span>Settings</span>
            </Link>
          </nav>
        </div>

        {/* Footer User Account */}
        <div className="pt-4 border-t border-[#262626]">
          <Link
            href="/dashboard/settings"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-[#8A8887] hover:text-[#CDCBCA] hover:bg-[#191919] text-sm font-medium transition-colors duration-200"
          >
            <span className="material-symbols-outlined text-[20px]">
              account_circle
            </span>
            <span>User Account</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[#8A8887] hover:text-[#CDCBCA] hover:bg-[#191919] text-sm font-medium transition-colors duration-200 disabled:opacity-50"
          >
            <span className="material-symbols-outlined text-[20px]">
              logout
            </span>
            <span>{loggingOut ? "Signing out..." : "Logout"}</span>
          </button>
        </div>
      </aside>

      {/* Main Content Shell */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header Bar */}
        <header className="sticky top-0 z-20 bg-[#080808]/90 backdrop-blur-md border-b border-[#262626] px-6 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-bold tracking-tight text-[#CDCBCA]">
              Dashboard
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <button
              aria-label="Notifications"
              className="w-9 h-9 rounded-lg bg-[#121212] border border-[#262626] flex items-center justify-center text-[#8A8887] hover:text-[#CDCBCA] hover:bg-[#191919] transition-colors duration-200"
              type="button"
            >
              <span className="material-symbols-outlined text-[20px]">
                notifications
              </span>
            </button>
            <button
              aria-label="Help"
              className="w-9 h-9 rounded-lg bg-[#121212] border border-[#262626] flex items-center justify-center text-[#8A8887] hover:text-[#CDCBCA] hover:bg-[#191919] transition-colors duration-200"
              type="button"
            >
              <span className="material-symbols-outlined text-[20px]">
                help
              </span>
            </button>
          </div>
        </header>

        {/* Dashboard Canvas */}
        <main className="flex-1 p-6 max-w-7xl w-full mx-auto flex flex-col gap-8">
          {instagramMessage && (
            <div
              role="status"
              className="rounded-lg border border-[#262626] bg-[#121212] px-4 py-3 text-sm text-[#CDCBCA]"
            >
              {instagramMessage}
            </div>
          )}
          {/* Top Row: 2-Column Grid */}
          <section
            aria-label="Account and MCP Overview"
            className="grid grid-cols-1 lg:grid-cols-2 gap-6"
          >
            {/* 1. User Profile Card */}
            <div className="bg-[#121212] border border-[#262626] rounded-lg p-6 flex flex-col justify-between gap-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="relative w-14 h-14 rounded-lg overflow-hidden border border-[#262626] shrink-0">
                    <Image
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuBi1ZUqjEI8MI6eGKe_puppESRsE53NmU-QCSxL16WRmYJ7vjJbxN-atuK1351hwm-snc18-0u3FAyvXnhcAunCt1vqiLQG_wsihIF6zz-G5HVo-jqMlWnRIt-YQNTr9nLBLviTnyNq8jgX6Wbft-Gij1fJqYWDfz18cCXIEIfBiAdwm9Q8kdws_4AeffiuivLGdyObav0ljUyxd7MautnhDYoBQPlqdDX5sExvrhrjlxvfFrt76mPtdXSLBv6BYg"
                      alt="User avatar"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-col">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <h2 className="text-base font-bold text-[#CDCBCA]">
                        {sessionLoading
                          ? "Loading..."
                          : session?.user?.name || "InstaPilot User"}
                      </h2>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-[#191919] text-[#CDCBCA] border border-[#262626]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#D41514]"></span>
                        {sessionLoading ? "Loading..." : "Signed in"}
                      </span>
                    </div>
                    <p className="text-sm text-[#8A8887] mt-0.5">
                      {session?.user?.email || ""}
                    </p>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#262626]">
                <div className="bg-[#191919] rounded-lg p-3.5 border border-[#262626] flex flex-col gap-1">
                  <span className="text-xs font-medium text-[#8A8887]">
                    Workspace Plan
                  </span>
                  <span className="text-sm font-semibold text-[#CDCBCA]">
                    Pro Workspace
                  </span>
                </div>
                <div className="bg-[#191919] rounded-lg p-3.5 border border-[#262626] flex flex-col gap-1">
                  <span className="text-xs font-medium text-[#8A8887]">
                    Authentication
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[#D41514] text-[18px]">
                      verified_user
                    </span>
                    <span className="text-sm font-semibold text-[#CDCBCA]">
                      Meta Unified Login Ready
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* 2. MCP Credentials Status Card */}
            <div className="bg-[#121212] border border-[#262626] rounded-lg p-6 flex flex-col justify-between gap-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2.5">
                    <h2 className="text-base font-bold text-[#CDCBCA]">
                      MCP Access Status
                    </h2>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#191919] text-[#CDCBCA] border border-[#262626]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D41514]"></span>
                      Configured
                    </span>
                  </div>
                  <p className="text-xs text-[#8A8887]">
                    3 Active Tokens · Last used 4 mins ago
                  </p>
                </div>
                <Link
                  href="/dashboard/access"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#191919] hover:bg-[#080808] text-[#CDCBCA] text-xs font-semibold border border-[#262626] transition-colors duration-200 shrink-0"
                >
                  <span>Manage MCP Access</span>
                  <span className="material-symbols-outlined text-[16px]">
                    arrow_forward
                  </span>
                </Link>
              </div>
              <div className="flex flex-col gap-2">
                <label
                  className="text-xs font-medium text-[#8A8887]"
                  htmlFor="mcp-endpoint"
                >
                  MCP Endpoint URL
                </label>
                <div className="flex items-center gap-2 bg-[#191919] border border-[#262626] rounded-lg p-2 pl-3">
                  <code
                    className="text-xs sm:text-sm font-mono text-[#CDCBCA] truncate flex-1"
                    id="mcp-endpoint"
                  >
                    mcp://instapilot.dev/v1/sse
                  </code>
                  <button
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#121212] hover:bg-[#080808] text-[#CDCBCA] text-xs font-semibold border border-[#262626] transition-colors duration-200 shrink-0"
                    onClick={copyMcpEndpoint}
                    type="button"
                  >
                    <span className="material-symbols-outlined text-[15px]">
                      {copyStatus === "copy" ? "content_copy" : "check"}
                    </span>
                    <span>{copyText}</span>
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Main Section: Connected Instagram Accounts */}
          <section
            aria-label="Connected Instagram Accounts"
            className="flex flex-col gap-5"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <h2 className="text-lg font-bold text-[#CDCBCA] tracking-tight">
                  Connected Instagram Accounts
                </h2>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#121212] border border-[#262626] text-[#8A8887]">
                  {accountsLoading
                    ? "Loading..."
                    : `${accounts.length} Accounts`}
                </span>
              </div>
              <button
                onClick={handleConnectInstagram}
                disabled={connectingInstagram}
                aria-label="Add Instagram Account"
                className="w-8 h-8 flex items-center justify-center rounded-lg bg-[#D41514]/15 hover:bg-[#D41514]/25 text-[#D41514] border border-[#D41514]/30 transition-colors"
                type="button"
              >
                <span className="material-symbols-outlined text-[20px]">
                  add
                </span>
              </button>
            </div>

            <div className="bg-[#121212] border border-[#262626] rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#262626] bg-[#080808]/40">
                      <th className="py-4 px-6 text-xs font-semibold uppercase tracking-wider text-[#8A8887]">
                        Account
                      </th>
                      <th className="py-4 px-6 text-xs font-semibold uppercase tracking-wider text-[#8A8887]">
                        Type
                      </th>
                      <th className="py-4 px-6 text-xs font-semibold uppercase tracking-wider text-[#8A8887]">
                        Status
                      </th>
                      <th className="py-4 px-6 text-xs font-semibold uppercase tracking-wider text-[#8A8887]">
                        Last Synced
                      </th>
                      <th className="py-4 px-6 text-xs font-semibold uppercase tracking-wider text-[#8A8887] text-right">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#262626]">
                    {accountsLoading ? (
                      <tr>
                        <td
                          colSpan={5}
                          className="py-10 px-6 text-center text-sm text-[#8A8887]"
                        >
                          Loading Instagram accounts...
                        </td>
                      </tr>
                    ) : accountsError ? (
                      <tr>
                        <td
                          colSpan={5}
                          className="py-10 px-6 text-center text-sm text-[#D41514]"
                        >
                          {accountsError}
                        </td>
                      </tr>
                    ) : accounts.length === 0 ? (
                      <tr>
                        <td
                          colSpan={5}
                          className="py-10 px-6 text-center text-sm text-[#8A8887]"
                        >
                          No Instagram accounts connected yet. Use the + button
                          to connect an account.
                        </td>
                      </tr>
                    ) : (
                      accounts.map((account) => (
                        <tr
                          key={account.id}
                          className="group hover:bg-[#191919] transition-colors"
                        >
                          <td className="py-4 px-6">
                            <div className="flex items-center gap-3.5">
                              <div className="w-10 h-10 rounded-full border border-[#262626] bg-[#191919] overflow-hidden flex items-center justify-center shrink-0">
                                {account.profile_picture_url ? (
                                  <Image
                                    src={account.profile_picture_url}
                                    alt={`@${account.username} profile picture`}
                                    width={40}
                                    height={40}
                                    className="w-full h-full object-cover"
                                    unoptimized
                                  />
                                ) : (
                                  <span className="material-symbols-outlined text-[#8A8887]">
                                    photo_camera
                                  </span>
                                )}
                              </div>
                              <span className="text-sm font-bold text-[#CDCBCA]">
                                @{account.username.replace(/^@/, "")}
                              </span>
                            </div>
                          </td>

                          <td className="py-4 px-6">
                            <span className="text-sm text-[#8A8887]">
                              Instagram
                            </span>
                          </td>

                          <td className="py-4 px-6">
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#191919] text-[#CDCBCA] border border-[#262626]">
                              <span
                                className={`w-1.5 h-1.5 rounded-full ${
                                  account.status === "connected"
                                    ? "bg-[#D41514]"
                                    : "bg-[#8A8887]"
                                }`}
                              />
                              {account.status === "connected"
                                ? "Connected"
                                : "Disconnected"}
                            </span>
                          </td>

                          <td className="py-4 px-6">
                            <span className="text-sm text-[#8A8887]">
                              {new Date(
                                account.updated_at,
                              ).toLocaleDateString()}
                            </span>
                          </td>

                          <td className="py-4 px-6 text-right">
                            <span className="text-xs font-semibold text-[#8A8887]">
                              {account.status === "connected"
                                ? "Healthy"
                                : "Reconnect required"}
                            </span>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#080808]" />}>
      <DashboardContent />
    </Suspense>
  );
}
