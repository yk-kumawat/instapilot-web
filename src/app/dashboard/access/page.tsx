"use client";

import { useState, useCallback } from "react";
import Link from "next/link";

type Token = {
  id: number;
  name: string;
  created: string;
  lastUsed: string;
  expires: string;
  status: "Active" | "Expiring Soon" | "Expired";
  action: "Revoke" | "Remove";
};

type Tab = "antigravity" | "custom";

export default function MCPAccessPage() {
  const [tokens, setTokens] = useState<Token[]>([
    { id: 1, name: "Antigravity Main", created: "Dec 15, 2024", lastUsed: "4 mins ago", expires: "Never", status: "Active", action: "Revoke" },
    { id: 2, name: "CLI Testing", created: "Nov 3, 2024", lastUsed: "2 days ago", expires: "Dec 3, 2024", status: "Expiring Soon", action: "Revoke" },
    { id: 3, name: "Old Token", created: "Oct 1, 2024", lastUsed: "Oct 15, 2024", expires: "Oct 15, 2024", status: "Expired", action: "Remove" },
  ]);
  const [pendingRevokeId, setPendingRevokeId] = useState<number | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showRevealModal, setShowRevealModal] = useState(false);
  const [showRevokeModal, setShowRevokeModal] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>("antigravity");
  const [tokenName, setTokenName] = useState("");
  const [neverExpires, setNeverExpires] = useState(false);
  const [generatedToken, setGeneratedToken] = useState("");
  const [copyStatus, setCopyStatus] = useState<Record<string, "copy" | "check">>({});

  const generateToken = () => {
    const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let result = "mcp_instapilot_";
    for (let i = 0; i < 24; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  };

  const handleCopy = useCallback(async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopyStatus((prev) => ({ ...prev, [key]: "check" }));
      setTimeout(() => setCopyStatus((prev) => ({ ...prev, [key]: "copy" })), 2000);
    } catch {
      // Fallback for environments without clipboard API
    }
  }, []);

  const renderStatusBadge = (status: Token["status"]) => {
    if (status === "Active") {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#CDCBCA]">
          <span className="h-2 w-2 rounded-full bg-[#D41514]" aria-hidden="true" />
          Active
        </span>
      );
    }
    if (status === "Expiring Soon") {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F5A623]">
          <span className="h-2 w-2 rounded-full bg-[#F5A623]" aria-hidden="true" />
          Expiring Soon
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8A8887]">
        <span className="h-2 w-2 rounded-full bg-[#8A8887]" aria-hidden="true" />
        Expired
      </span>
    );
  };

  const handleTokenAction = (id: number, action: "revoke" | "remove") => {
    const target = tokens.find((t) => t.id === id);
    if (!target) return;

    if (action === "remove") {
      setTokens((prev) => prev.filter((t) => t.id !== id));
    } else {
      setPendingRevokeId(id);
      setShowRevokeModal(true);
    }
  };

  const handleCreateToken = (e: React.FormEvent) => {
    e.preventDefault();
    const name = tokenName.trim();
    if (!name) return;

    const expires = neverExpires ? "Never" : "Mar 15, 2025";
    const newToken: Token = {
      id: Date.now(),
      name,
      created: "Just now",
      lastUsed: "Never",
      expires,
      status: "Active",
      action: "Revoke",
    };

    setTokens((prev) => [newToken, ...prev]);
    setTokenName("");
    setNeverExpires(false);
    setShowCreateModal(false);
    setGeneratedToken(generateToken());
    setShowRevealModal(true);
  };

  const handleConfirmRevoke = () => {
    if (pendingRevokeId !== null) {
      const target = tokens.find((t) => t.id === pendingRevokeId);
      setTokens((prev) => prev.filter((t) => t.id !== pendingRevokeId));
      setPendingRevokeId(null);
      setShowRevokeModal(false);
    }
  };

  return (
    <div className="bg-[#080808] text-[#CDCBCA] antialiased min-h-screen flex font-sans">
      {/* Persistent Left Sidebar */}
      <aside className="hidden md:flex flex-col justify-between h-screen w-64 bg-[#121212] border-r border-[#262626] p-4 sticky top-0 shrink-0">
        <div className="flex flex-col gap-6">
          {/* Brand Mark */}
          <Link href="/" className="flex items-center gap-3 px-2 py-1">
            <div className="w-8 h-8 rounded-lg bg-[#191919] border border-[#262626] flex items-center justify-center shrink-0">
              <span className="w-3 h-3 rounded-full bg-[#D41514] block" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold tracking-tight text-[#CDCBCA] leading-tight">InstaPilot</span>
              <span className="text-xs text-[#8A8887] font-medium">Instagram MCP</span>
            </div>
          </Link>

          {/* Navigation Items */}
          <nav aria-label="Main Navigation" className="flex flex-col gap-1">
            <Link
              href="/dashboard"
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-[#8A8887] hover:text-[#CDCBCA] hover:bg-[#191919] text-sm font-medium transition-colors duration-200"
            >
              <span className="material-symbols-outlined text-[20px]">dashboard</span>
              <span>Dashboard</span>
            </Link>
            <Link
              href="/dashboard/access"
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-[#191919] text-[#CDCBCA] font-semibold text-sm transition-colors duration-200 border border-[#262626]"
            >
              <span className="material-symbols-outlined text-[#D41514] text-[20px]">key</span>
              <span>MCP Access</span>
            </Link>
            <Link
              href="/dashboard/settings"
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-[#8A8887] hover:text-[#CDCBCA] hover:bg-[#191919] text-sm font-medium transition-colors duration-200"
            >
              <span className="material-symbols-outlined text-[20px]">settings</span>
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
            <span className="material-symbols-outlined text-[20px]">account_circle</span>
            <span>User Account</span>
          </Link>
        </div>
      </aside>

      {/* Main Content Shell */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header Bar */}
        <header className="sticky top-0 z-20 bg-[#080808]/90 backdrop-blur-md border-b border-[#262626] px-6 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-bold tracking-tight text-[#CDCBCA]">MCP Access</h1>
          </div>
          <div className="flex items-center gap-2">
            <button
              aria-label="Notifications"
              className="w-9 h-9 rounded-lg bg-[#121212] border border-[#262626] flex items-center justify-center text-[#8A8887] hover:text-[#CDCBCA] hover:bg-[#191919] transition-colors duration-200"
              type="button"
            >
              <span className="material-symbols-outlined text-[20px]">notifications</span>
            </button>
            <button
              aria-label="Help"
              className="w-9 h-9 rounded-lg bg-[#121212] border border-[#262626] flex items-center justify-center text-[#8A8887] hover:text-[#CDCBCA] hover:bg-[#191919] transition-colors duration-200"
              type="button"
            >
              <span className="material-symbols-outlined text-[20px]">help</span>
            </button>
          </div>
        </header>

        {/* Main Workspace */}
        <main className="flex-1 p-6 max-w-7xl w-full mx-auto flex flex-col gap-8">
          {/* Section 1: MCP Connection Status Card */}
          <section aria-labelledby="mcp-status-heading" className="bg-[#121212] border border-[#262626] rounded-lg p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <h2 className="text-lg font-bold text-[#CDCBCA]" id="mcp-status-heading">MCP Connection Status</h2>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#191919] border border-[#262626] text-[#CDCBCA]">
                  <span className="h-2 w-2 rounded-full bg-[#D41514]" aria-hidden="true" />
                  Configured
                </span>
              </div>
            </div>
            <p className="mt-2 text-sm text-[#8A8887]">Your MCP endpoint is ready. Connect AI clients to access Instagram data.</p>
            <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#080808] border border-[#262626] rounded-lg px-4 py-3">
              <code className="text-sm text-[#CDCBCA] select-all break-all" id="mcp-endpoint-text">mcp://instapilot.dev/v1/sse</code>
              <button
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-[#191919] hover:bg-[#262626] text-[#CDCBCA] border border-[#262626] transition-colors duration-200 shrink-0"
                onClick={() => handleCopy("mcp://instapilot.dev/v1/sse", "mcp-endpoint")}
                type="button"
              >
                <span className="material-symbols-outlined text-[16px]">{copyStatus["mcp-endpoint"] === "copy" ? "content_copy" : "check"}</span>
                <span>{copyStatus["mcp-endpoint"] === "copy" ? "Copy" : "Copied"}</span>
              </button>
            </div>
            <p className="mt-3 text-xs text-[#8A8887] flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[16px]">info</span>
              Works with Antigravity and any MCP-compatible client.
            </p>
          </section>

          {/* Section 2: Personal Access Tokens */}
          <section aria-labelledby="pat-heading" className="bg-[#121212] border border-[#262626] rounded-lg overflow-hidden">
            <div className="p-6 border-b border-[#262626] flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-bold text-[#CDCBCA]" id="pat-heading">Personal Access Tokens</h2>
                <p className="mt-1 text-sm text-[#8A8887]">Manage authentication tokens for your AI clients and automation scripts.</p>
              </div>
              <button
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold bg-[#D41514] hover:bg-[#B81110] text-white transition-colors duration-200"
                onClick={() => setShowCreateModal(true)}
                type="button"
              >
                <span className="material-symbols-outlined text-[18px]">add</span>
                Create Token
              </button>
            </div>

            {tokens.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#262626] text-xs font-semibold text-[#8A8887] bg-[#121212]">
                      <th className="py-3.5 px-6" scope="col">Name</th>
                      <th className="py-3.5 px-6" scope="col">Created</th>
                      <th className="py-3.5 px-6" scope="col">Last Used</th>
                      <th className="py-3.5 px-6" scope="col">Expires</th>
                      <th className="py-3.5 px-6" scope="col">Status</th>
                      <th className="py-3.5 px-6 text-right" scope="col">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#262626] text-sm">
                    {tokens.map((token) => (
                      <tr key={token.id} className="hover:bg-[#191919] transition-colors duration-150">
                        <td className="py-3.5 px-6 font-medium text-[#CDCBCA]">{token.name}</td>
                        <td className="py-3.5 px-6 text-[#8A8887]">{token.created}</td>
                        <td className="py-3.5 px-6 text-[#8A8887]">{token.lastUsed}</td>
                        <td className="py-3.5 px-6 text-[#8A8887]">{token.expires}</td>
                        <td className="py-3.5 px-6">{renderStatusBadge(token.status)}</td>
                        <td className="py-3.5 px-6 text-right">
                          <button
                            onClick={() => handleTokenAction(token.id, token.action.toLowerCase() as "revoke" | "remove")}
                            className="px-3 py-1 rounded-md text-xs font-medium bg-[#191919] hover:bg-[#262626] text-[#CDCBCA] border border-[#262626] transition-colors duration-200"
                            type="button"
                          >
                            {token.action}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="py-12 px-6 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#191919] border border-[#262626] text-[#8A8887]">
                  <span className="material-symbols-outlined text-[24px]">key</span>
                </div>
                <p className="mt-4 text-sm text-[#8A8887]">No tokens yet. Create your first token to connect an AI client.</p>
                <button
                  className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold bg-[#D41514] hover:bg-[#B81110] text-white transition-colors duration-200"
                  onClick={() => setShowCreateModal(true)}
                  type="button"
                >
                  <span className="material-symbols-outlined text-[18px]">add</span>
                  Create Token
                </button>
              </div>
            )}
          </section>

          {/* Section 3: AI Client Configuration */}
          <section aria-labelledby="client-config-heading" className="bg-[#121212] border border-[#262626] rounded-lg p-6">
            <div>
              <h2 className="text-lg font-bold text-[#CDCBCA]" id="client-config-heading">Connect Your AI Client</h2>
              <p className="mt-1 text-sm text-[#8A8887]">Copy the configuration for your preferred client.</p>
            </div>

            {/* Tabs */}
            <div aria-label="AI Client Configuration Options" className="mt-5 flex flex-wrap items-center gap-2 border-b border-[#262626] pb-4" role="tablist">
              <button
                aria-controls="panel-antigravity"
                aria-selected={activeTab === "antigravity"}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D41514] ${
                  activeTab === "antigravity"
                    ? "bg-[#191919] text-[#CDCBCA] border border-[#262626]"
                    : "text-[#8A8887] hover:bg-[#191919] hover:text-[#CDCBCA] border border-transparent"
                }`}
                id="tab-antigravity"
                role="tab"
                onClick={() => setActiveTab("antigravity")}
                type="button"
              >
                Antigravity
              </button>
              <button
                aria-controls="panel-custom"
                aria-selected={activeTab === "custom"}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D41514] ${
                  activeTab === "custom"
                    ? "bg-[#191919] text-[#CDCBCA] border border-[#262626]"
                    : "text-[#8A8887] hover:bg-[#191919] hover:text-[#CDCBCA] border border-transparent"
                }`}
                id="tab-custom"
                role="tab"
                onClick={() => setActiveTab("custom")}
                type="button"
              >
                Custom MCP Client
              </button>
              <button
                aria-selected="false"
                className="px-4 py-2 rounded-full text-sm font-medium text-[#8A8887]/60 bg-[#080808] border border-[#262626]/60 cursor-not-allowed flex items-center gap-2"
                disabled
                role="tab"
                type="button"
              >
                <span>VS Code Extension</span>
                <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#191919] text-[#8A8887] border border-[#262626]">coming soon</span>
              </button>
            </div>

            {/* Antigravity Panel */}
            <div
              aria-labelledby="tab-antigravity"
              className={`mt-5 space-y-4 ${activeTab !== "antigravity" ? "hidden" : ""}`}
              id="panel-antigravity"
              role="tabpanel"
            >
              <div className="relative bg-[#080808] border border-[#262626] rounded-lg p-4">
                <button
                  className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-[#191919] hover:bg-[#262626] text-[#CDCBCA] border border-[#262626] transition-colors duration-200"
                  onClick={() => handleCopy(`{\n  "mcpServers": {\n    "instapilot": {\n      "command": "npx",\n      "args": ["-y", "@instapilot/mcp-client"],\n      "env": {\n        "INSTAPILOT_TOKEN": "mcp_instapilot_xxxxxxxxxxxx"\n      }\n    }\n  }\n}`, "antigravity-json")}
                  type="button"
                >
                  <span className="material-symbols-outlined text-[16px]">{copyStatus["antigravity-json"] === "copy" ? "content_copy" : "check"}</span>
                  <span>{copyStatus["antigravity-json"] === "copy" ? "Copy" : "Copied"}</span>
                </button>
                <pre className="text-xs sm:text-sm text-[#CDCBCA] overflow-x-auto pr-24 leading-relaxed" id="antigravity-json">
{`{
  "mcpServers": {
    "instapilot": {
      "command": "npx",
      "args": ["-y", "@instapilot/mcp-client"],
      "env": {
        "INSTAPILOT_TOKEN": "mcp_instapilot_xxxxxxxxxxxx"
      }
    }
  }
}`}
                </pre>
              </div>
              <div>
                <a
                  className="inline-flex items-center gap-1 text-sm font-medium text-[#CDCBCA] hover:text-[#D41514] transition-colors duration-200"
                  href="#"
                >
                  View Antigravity docs →
                </a>
              </div>
            </div>

            {/* Custom MCP Client Panel */}
            <div
              aria-labelledby="tab-custom"
              className={`mt-5 space-y-4 ${activeTab !== "custom" ? "hidden" : ""}`}
              id="panel-custom"
              role="tabpanel"
            >
              <div>
                <label className="block text-xs font-semibold text-[#8A8887] mb-2">Endpoint</label>
                <div className="flex items-center justify-between gap-3 bg-[#080808] border border-[#262626] rounded-lg px-4 py-3">
                  <code className="text-sm text-[#CDCBCA] break-all" id="custom-endpoint-text">mcp://instapilot.dev/v1/sse</code>
                  <button
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-[#191919] hover:bg-[#262626] text-[#CDCBCA] border border-[#262626] transition-colors duration-200 shrink-0"
                    onClick={() => handleCopy("mcp://instapilot.dev/v1/sse", "custom-endpoint")}
                    type="button"
                  >
                    <span className="material-symbols-outlined text-[16px]">{copyStatus["custom-endpoint"] === "copy" ? "content_copy" : "check"}</span>
                    <span>{copyStatus["custom-endpoint"] === "copy" ? "Copy" : "Copied"}</span>
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#8A8887] mb-2">Auth</label>
                <div className="flex items-center justify-between gap-3 bg-[#080808] border border-[#262626] rounded-lg px-4 py-3">
                  <code className="text-sm text-[#CDCBCA] break-all" id="custom-auth-text">Bearer &lt;your-token&gt;</code>
                  <button
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-[#191919] hover:bg-[#262626] text-[#CDCBCA] border border-[#262626] transition-colors duration-200 shrink-0"
                    onClick={() => handleCopy("Bearer <your-token>", "custom-auth")}
                    type="button"
                  >
                    <span className="material-symbols-outlined text-[16px]">{copyStatus["custom-auth"] === "copy" ? "content_copy" : "check"}</span>
                    <span>{copyStatus["custom-auth"] === "copy" ? "Copy" : "Copied"}</span>
                  </button>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>

      {/* Create Token Modal */}
      {showCreateModal && (
        <div
          aria-labelledby="create-modal-title"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          role="dialog"
        >
          <div className="w-full max-w-md bg-[#121212] border border-[#262626] rounded-lg p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-[#CDCBCA]" id="create-modal-title">Create Personal Access Token</h3>
            <form onSubmit={handleCreateToken} className="mt-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#CDCBCA] mb-1.5" htmlFor="token-name-input">Token Name</label>
                <input
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#191919] border border-[#262626] text-sm text-[#CDCBCA] placeholder-[#8A8887] focus:outline-none focus:border-[#D41514] focus:ring-1 focus:ring-[#D41514]"
                  id="token-name-input"
                  placeholder="Antigravity, CLI, Custom App..."
                  required
                  type="text"
                  value={tokenName}
                  onChange={(e) => setTokenName(e.target.value)}
                  autoFocus
                />
              </div>
              <div className="flex items-center gap-2.5 pt-1">
                <input
                  className="h-4 w-4 rounded bg-[#191919] border-[#262626] text-[#D41514] focus:ring-[#D41514] focus:ring-offset-[#121212]"
                  id="never-expires-checkbox"
                  type="checkbox"
                  checked={neverExpires}
                  onChange={(e) => setNeverExpires(e.target.checked)}
                />
                <label className="text-sm text-[#CDCBCA]" htmlFor="never-expires-checkbox">
                  Never expires <span className="text-[#8A8887] text-xs">(unchecked = 90-day default)</span>
                </label>
              </div>
              <div className="pt-4 flex items-center justify-end gap-3 border-t border-[#262626]">
                <button
                  className="px-4 py-2 rounded-lg text-sm font-medium bg-[#191919] hover:bg-[#262626] text-[#CDCBCA] border border-[#262626] transition-colors duration-200"
                  onClick={() => setShowCreateModal(false)}
                  type="button"
                >
                  Cancel
                </button>
                <button className="px-4 py-2 rounded-lg text-sm font-semibold bg-[#D41514] hover:bg-[#B81110] text-white transition-colors duration-200" type="submit">
                  Generate Token
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Token Reveal Modal */}
      {showRevealModal && (
        <div
          aria-labelledby="reveal-modal-title"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          role="dialog"
        >
          <div className="w-full max-w-md bg-[#121212] border border-[#262626] rounded-lg p-6 shadow-2xl">
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-[#D41514]">check_circle</span>
              <h3 className="text-lg font-bold text-[#CDCBCA]" id="reveal-modal-title">Token Generated</h3>
            </div>
            <div className="mt-4 p-3.5 rounded-lg bg-[#080808] border border-[#262626] flex items-center justify-between gap-3">
              <code className="text-sm text-[#CDCBCA] break-all select-all" id="generated-token-value">{generatedToken}</code>
              <button
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-[#191919] hover:bg-[#262626] text-[#CDCBCA] border border-[#262626] transition-colors duration-200 shrink-0"
                onClick={() => handleCopy(generatedToken, "generated-token")}
                type="button"
              >
                <span className="material-symbols-outlined text-[16px]">{copyStatus["generated-token"] === "copy" ? "content_copy" : "check"}</span>
                <span>{copyStatus["generated-token"] === "copy" ? "Copy" : "Copied"}</span>
              </button>
            </div>
            <div className="mt-4 p-3 rounded-lg bg-[#191919] border border-[#262626] flex items-start gap-2.5">
              <span className="material-symbols-outlined text-[#F5A623] text-[18px] shrink-0 mt-0.5">warning</span>
              <p className="text-xs text-[#CDCBCA]">Save this token now. It will never be shown again.</p>
            </div>
            <div className="mt-5 flex justify-end">
              <button
                className="px-5 py-2 rounded-lg text-sm font-semibold bg-[#D41514] hover:bg-[#B81110] text-white transition-colors duration-200"
                onClick={() => setShowRevealModal(false)}
                type="button"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Revoke Confirmation Modal */}
      {showRevokeModal && (
        <div
          aria-labelledby="revoke-modal-title"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          role="dialog"
        >
          <div className="w-full max-w-md bg-[#121212] border border-[#262626] rounded-lg p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-[#CDCBCA]" id="revoke-modal-title">Revoke Token</h3>
            <p className="mt-2 text-sm text-[#8A8887]" id="revoke-modal-desc">
              {pendingRevokeId !== null
                ? `Revoke '${tokens.find((t) => t.id === pendingRevokeId)?.name}'? This cannot be undone. The token will stop working immediately.`
                : "Are you sure you want to revoke this token? This cannot be undone."}
            </p>
            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                className="px-4 py-2 rounded-lg text-sm font-medium bg-[#191919] hover:bg-[#262626] text-[#CDCBCA] border border-[#262626] transition-colors duration-200"
                onClick={() => { setPendingRevokeId(null); setShowRevokeModal(false); }}
                type="button"
              >
                Keep Token
              </button>
              <button
                className="px-4 py-2 rounded-lg text-sm font-semibold bg-[#D41514] hover:bg-[#B81110] text-white transition-colors duration-200"
                onClick={handleConfirmRevoke}
                type="button"
              >
                Revoke
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}