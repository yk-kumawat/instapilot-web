"use client";

import { authClient } from "@/lib/auth/client";
import Link from "next/link";
import { useState } from "react";

type AccountCheckResponse = {
  success: boolean;
  exists: boolean;
  error?: string;
};

export default function LoginPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [otpDigits, setOtpDigits] = useState("".repeat(6));
  const [phase, setPhase] = useState<"email" | "otp">("email");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleGoogleSignUp = async () => {
    setError(null);
    setSubmitting(true);

    try {
      const { error } = await authClient.signIn.social({
        provider: "google",
        callbackURL: "/dashboard",
        errorCallbackURL: "/signup",
      });

      if (error) {
        setError(error.message || "Google sign-up failed.");
        setSubmitting(false);
      }
    } catch {
      setError("Unable to connect to Google. Please try again.");
      setSubmitting(false);
    }
  };

  const handleEmailSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (!name.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    const normalizedEmail = email.trim().toLowerCase();

    if (!isValidEmail(normalizedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    setSubmitting(true);

    try {
      // Check whether the email is already registered.
      const checkResponse = await fetch("/api/account/check", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: normalizedEmail }),
      });

      const accountCheck = (await checkResponse.json()) as AccountCheckResponse;

      if (!checkResponse.ok || !accountCheck.success) {
        setError(accountCheck.error || "Unable to check your account.");
        return;
      }

      if (accountCheck.exists) {
        setError(
          "An account with this email already exists. Please sign in instead.",
        );
        return;
      }

      // Send OTP only if the email is not registered.
      const { error } = await authClient.emailOtp.sendVerificationOtp({
        email: normalizedEmail,
        type: "sign-in",
      });

      if (error) {
        setError(error.message || "Unable to send verification code.");
        return;
      }

      setPhase("otp");
    } catch {
      setError("Unable to process your request. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleOtpSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (otpDigits.length !== 6 || !/^\d{6}$/.test(otpDigits)) {
      setError("Please enter a valid 6-digit verification code.");
      return;
    }

    setSubmitting(true);

    try {
      const { error } = await authClient.signIn.emailOtp({
        email: email.trim().toLowerCase(),
        otp: otpDigits,
        name: name.trim(),
      });

      if (error) {
        setError(error.message || "Invalid verification code.");
        return;
      }

      window.location.href = "/dashboard";
    } catch {
      setError("Unable to verify your email. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const isValidEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  return (
    <div className="min-h-screen bg-insta-primary text-white font-sans antialiased selection:bg-insta-tertiary/30 selection:text-white">
      {/* Faint Dark Architectural Grid */}
      <div
        className="fixed inset-0 architectural-grid pointer-events-none"
        aria-hidden="true"
      />
      {/* Subtle Animated Radial Laser Crimson Orb */}
      <div
        aria-hidden="true"
        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full blur-[120px] pointer-events-none crimson-orb"
        style={{
          background:
            "radial-gradient(circle, rgba(212, 21, 20, 0.85) 0%, rgba(212, 21, 20, 0.25) 45%, transparent 75%)",
        }}
      />

      <main className="relative z-10 flex min-h-screen items-center justify-center p-6">
        {/* Center-Aligned Login Card */}
        <div className="w-full max-w-[440px] glass-card rounded-xl p-8 sm:p-10 shadow-2xl shadow-black/80">
          {/* 1) InstaPilot Logo/Branding */}
          <div className="flex flex-col items-center text-center mb-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 group focus:outline-none"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-insta-tertiary shadow-[0_0_12px_rgba(212,21,20,0.8)] group-hover:scale-125 transition-transform duration-300" />
              <span className="text-2xl font-extrabold tracking-tight text-white">
                InstaPilot
              </span>
            </Link>
          </div>

          {/* PHASE 1: Email Entry */}
          {phase === "email" && (
            <div className="space-y-5">
              <p className="mt-2.5 mb-8 text-sm font-medium text-insta-secondary/70 text-center">
                Sign up to your MCP workspace
              </p>

              {/* Primary CTA Button: Sign up with Google */}
              <button
                onClick={handleGoogleSignUp}
                disabled={submitting}
                type="button"
                id="google-signup-btn"
                className="w-full flex items-center justify-center gap-3 bg-[#FFFFFF] hover:bg-[#f5f5f5] text-[#1F1F1F] font-medium text-sm py-3.5 px-5 rounded-lg border border-black/10 shadow-sm transition-all duration-200 active:scale-95 focus:outline-none focus:ring-2 focus:ring-white/40 focus:ring-offset-2 focus:ring-offset-insta-primary"
              >
                {/* Google G Icon */}
                <svg
                  className="w-[18px] h-[18px] shrink-0"
                  viewBox="0 0 48 48"
                  aria-hidden="true"
                >
                  <path
                    fill="#FFC107"
                    d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24s8.955,20,20,20c11.045,0,20-8.955,20-20c0-1.341-0.138-2.65-0.389-3.917z"
                  />
                  <path
                    fill="#FF3D00"
                    d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"
                  />
                  <path
                    fill="#4CAF50"
                    d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"
                  />
                  <path
                    fill="#1976D2"
                    d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.002,0.003-0.003l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.349,43.611,20.083z"
                  />
                </svg>
                <span>Sign up with Google</span>
              </button>

              {/* Horizontal Divider */}
              <div className="relative flex items-center my-7">
                <div className="flex-grow border-t border-insta-secondary/10" />
                <span className="shrink-0 mx-4 text-xs font-medium text-insta-secondary/60 tracking-widest uppercase">
                  or continue with email
                </span>
                <div className="flex-grow border-t border-insta-secondary/10" />
              </div>

              {/* Email Form */}
              <form
                onSubmit={handleEmailSubmit}
                className="space-y-5"
                noValidate
              >
                {/* Full Name Field */}
                <div className="space-y-2">
                  <label
                    htmlFor="name"
                    className="block text-xs font-semibold text-insta-secondary"
                  >
                    Full name
                  </label>
                  <input
                    id="name"
                    type="text"
                    placeholder="John Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    disabled={submitting}
                    required
                    autoComplete="name"
                    className="w-full rounded-lg bg-insta-primary/80 backdrop-blur-sm border border-insta-secondary/30 hover:border-insta-secondary/50 focus:outline-none focus:ring-2 focus:ring-insta-tertiary/50 px-4 py-3 text-sm text-white placeholder-insta-secondary/50 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  />
                </div>

                {/* Email Field */}
                <div className="space-y-2">
                  <label
                    htmlFor="email"
                    className="block text-xs font-semibold text-insta-secondary"
                  >
                    Email address
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={submitting}
                    required
                    autoComplete="email"
                    className="w-full rounded-lg bg-insta-primary/80 backdrop-blur-sm border border-insta-secondary/30 hover:border-insta-secondary/50 focus:outline-none focus:ring-2 focus:ring-insta-tertiary/50 px-4 py-3 text-sm text-white placeholder-insta-secondary/50 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  />
                </div>

                {/* Validation Feedback Message */}
                {error && (
                  <div className="hidden sm:flex items-center gap-1.5 pt-0.5 text-xs font-medium text-insta-tertiary animate-in fade-in slide-in-from-top-2 duration-200">
                    <span className="material-symbols-outlined text-[15px]">
                      error
                    </span>
                    <span>{error}</span>
                  </div>
                )}

                {/* Send OTP Button */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 px-5 rounded-lg text-white font-semibold text-sm bg-[#D41514] hover:bg-[#e01b1a] shadow-[0_4px_20px_rgba(212,21,20,0.3)] hover:shadow-[0_6px_26px_rgba(212,21,20,0.45)] transition-all duration-200 active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#D41514]/60 focus:ring-offset-2 focus:ring-offset-insta-primary mt-2"
                >
                  {submitting ? "Sending…" : "Send OTP"}
                </button>
              </form>

              {/* Sign Up Link */}
              <p className="mt-8 text-center text-xs font-medium text-insta-secondary/60">
                Don&apos;t have an account?{" "}
                <Link
                  href="/login"
                  className="text-white hover:text-insta-tertiary font-semibold transition-colors duration-200 ml-1"
                >
                  Sign in
                </Link>
              </p>
            </div>
          )}

          {/* PHASE 2: OTP Verification */}
          {phase === "otp" && (
            <div className="space-y-5">
              <div className="text-center mt-4 mb-7">
                <h2 className="text-lg font-bold text-white tracking-tight">
                  OTP sent
                </h2>
                <p className="mt-1.5 text-sm font-medium text-insta-secondary/70">
                  We sent a 6-digit code to{" "}
                  <span className="text-white font-semibold">{email}</span>
                </p>
              </div>

              <form onSubmit={handleOtpSubmit} className="space-y-5" noValidate>
                {/* OTP Inputs Grid */}
                <div className="grid grid-cols-6 gap-2.5" id="otp-inputs">
                  {[0, 1, 2, 3, 4, 5].map((i) => (
                    <input
                      key={i}
                      id={`otp-${i}`}
                      aria-label={`Digit ${i + 1}`}
                      autoComplete="one-time-code"
                      className="otp-digit w-full h-12 bg-[#161616] border border-white/10 rounded-lg text-center text-lg font-bold text-white transition-all duration-200 focus:outline-none focus:border-[#D41514]/80 focus:ring-2 focus:ring-[#D41514]/25 focus:bg-[#1a1a1a]"
                      inputMode="numeric"
                      maxLength={1}
                      pattern="[0-9]"
                      required
                      type="text"
                      value={otpDigits.charAt(i)}
                      onKeyDown={(e) => {
                        if (e.key === "Backspace" && !otpDigits[i] && i > 0) {
                          document.getElementById(`otp-${i - 1}`)?.focus();
                        }
                      }}
                      onChange={(e) => {
                        const pastedValue = e.target.value.replace(/\D/g, "");

                        if (pastedValue.length > 1) {
                          const digits = pastedValue.slice(0, 6);
                          setOtpDigits(digits);

                          const nextIndex = Math.min(digits.length, 5);
                          document.getElementById(`otp-${nextIndex}`)?.focus();
                          return;
                        }

                        const digit = pastedValue.slice(-1);

                        setOtpDigits((current) => {
                          const digits = current.padEnd(6, " ").split("");
                          digits[i] = digit || " ";
                          return digits.join("").trimEnd();
                        });

                        if (digit && i < 5) {
                          document.getElementById(`otp-${i + 1}`)?.focus();
                        }
                      }}
                    />
                  ))}
                </div>

                {/* Validation Feedback Message */}
                {error && (
                  <div className="hidden text-xs font-medium text-[#D41514] flex items-center gap-1.5 pt-0.5">
                    <span className="material-symbols-outlined text-[15px]">
                      error
                    </span>
                    <span>{error}</span>
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={submitting}
                  id="otp-submit-btn"
                  className="w-full bg-[#D41514] hover:bg-[#e01b1a] text-white font-semibold text-sm py-3.5 px-5 rounded-lg shadow-[0_4px_20px_rgba(212,21,20,0.3)] hover:shadow-[0_6px_26px_rgba(212,21,20,0.45)] transition-all duration-200 active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#D41514]/60 focus:ring-offset-2 focus:ring-offset-insta-primary mt-2"
                >
                  {submitting ? "Verifying…" : "Submit"}
                </button>
              </form>
            </div>
          )}
        </div>
      </main>

      <style jsx global>{`
        @keyframes orbFloat {
          0%,
          100% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 0.22;
          }
          50% {
            transform: translate(-50%, -54%) scale(1.08);
            opacity: 0.32;
          }
        }
        .crimson-orb {
          animation: orbFloat 8s ease-in-out infinite;
        }
        input:-webkit-autofill,
        input:-webkit-autofill:hover,
        input:-webkit-autofill:focus {
          -webkit-text-fill-color: #ffffff;
          -webkit-box-shadow: 0 0 0px 1000px #161616 inset;
          transition: background-color 5000s ease-in-out 0s;
        }
      `}</style>
    </div>
  );
}
