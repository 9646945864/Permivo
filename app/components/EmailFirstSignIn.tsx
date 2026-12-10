"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useSignIn } from "@clerk/nextjs";
import { AFTER_SIGN_IN } from "./ClerkAuthForms";

// Sign-in in two steps: enter your email, then choose to type your password or get a code by email.
// Only imported when Clerk keys are set. Unusual cases (an authenticator app, a password reset)
// hand off to Clerk's own form at /sign-in/factor-two or /sign-in/factor-one, which continues this sign-in.

type Step = "email" | "choose" | "password" | "code" | "device";

function messageOf(error: unknown): string {
  const e = error as { longMessage?: string; errors?: { longMessage?: string; message?: string }[] } | null;
  return e?.longMessage || e?.errors?.[0]?.longMessage || e?.errors?.[0]?.message || "Something went wrong. Try again.";
}

const input = "mt-1 w-full rounded-md border border-orange-200 px-3 py-2 text-gray-900 focus:border-orange-500 focus:outline-none";
const primary = "w-full rounded-md bg-orange-800 px-4 py-2 font-medium text-white hover:bg-orange-900 disabled:opacity-60";
const secondary = "w-full rounded-md border border-orange-300 bg-white px-4 py-2 font-medium text-orange-900 hover:border-orange-500 disabled:opacity-60";
const linkBtn = "text-sm text-orange-800 underline";

export default function EmailFirstSignIn() {
  const { signIn, fetchStatus } = useSignIn();
  const router = useRouter();
  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const busy = fetchStatus === "fetching";

  if (!signIn) return <p className="text-sm text-gray-600">Loading sign-in…</p>;

  const factors = signIn.supportedFirstFactors ?? [];
  const canPassword = factors.some((f) => f.strategy === "password");
  const canCode = factors.some((f) => f.strategy === "email_code");

  async function finish() {
    if (!signIn) return;
    if (signIn.status === "complete") {
      const { error } = await signIn.finalize({
        navigate: ({ decorateUrl }) => {
          const url = decorateUrl(AFTER_SIGN_IN);
          if (url.startsWith("http")) window.location.href = url;
          else router.push(url);
        },
      });
      if (error) setError(messageOf(error));
      return;
    }
    // New device or two-step verification: confirm with a code sent by email when that is offered.
    if (signIn.status === "needs_client_trust" || signIn.status === "needs_second_factor") {
      if (signIn.supportedSecondFactors?.some((f) => f.strategy === "email_code")) {
        const { error } = await signIn.mfa.sendEmailCode();
        if (error) return setError(messageOf(error));
        setCode("");
        setNotice(`This device is new to your account. We emailed a code to ${email} to confirm it's you.`);
        setStep("device");
        return;
      }
      router.push("/sign-in/factor-two");
      return;
    }
    router.push("/sign-in/factor-one");
  }

  async function submitEmail(e: FormEvent) {
    e.preventDefault();
    setError("");
    const { error } = await signIn!.create({ identifier: email.trim() });
    if (error) return setError(messageOf(error));
    setStep("choose");
  }

  async function sendCode() {
    setError("");
    const { error } = await signIn!.emailCode.sendCode();
    if (error) return setError(messageOf(error));
    setCode("");
    setNotice(`We emailed a 6-digit code to ${email}. It may take a minute to arrive.`);
    setStep("code");
  }

  async function submitPassword(e: FormEvent) {
    e.preventDefault();
    setError("");
    const { error } = await signIn!.password({ password });
    if (error) return setError(messageOf(error));
    await finish();
  }

  async function submitCode(e: FormEvent) {
    e.preventDefault();
    setError("");
    const { error } =
      step === "device" ? await signIn!.mfa.verifyEmailCode({ code: code.trim() }) : await signIn!.emailCode.verifyCode({ code: code.trim() });
    if (error) return setError(messageOf(error));
    await finish();
  }

  async function google() {
    setError("");
    const { error } = await signIn!.sso({
      strategy: "oauth_google",
      redirectUrl: AFTER_SIGN_IN,
      redirectCallbackUrl: "/sign-in/sso-callback",
    });
    if (error) setError(messageOf(error));
  }

  async function startOver() {
    await signIn!.reset();
    setPassword("");
    setCode("");
    setError("");
    setNotice("");
    setStep("email");
  }

  const emailLine = (
    <p className="text-sm text-gray-700">
      Signing in as <span className="font-medium">{email}</span>{" "}
      <button type="button" onClick={startOver} className={linkBtn}>
        Change
      </button>
    </p>
  );

  return (
    <div className="w-full max-w-sm rounded-lg border border-orange-200 bg-white p-6">
      {step === "email" && (
        <form onSubmit={submitEmail} className="space-y-4">
          <button type="button" onClick={google} disabled={busy} className={secondary}>
            Continue with Google
          </button>
          <p className="text-center text-xs uppercase tracking-wide text-gray-500">or</p>
          <label className="block text-sm font-medium text-gray-800">
            Email address
            <input
              type="email"
              required
              autoComplete="username"
              autoFocus
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={input}
            />
          </label>
          <button type="submit" disabled={busy || !email.trim()} className={primary}>
            Continue
          </button>
        </form>
      )}

      {step === "choose" && (
        <div className="space-y-4">
          {emailLine}
          <p className="font-medium text-gray-900">How do you want to sign in?</p>
          {canPassword && (
            <button type="button" onClick={() => { setError(""); setStep("password"); }} disabled={busy} className={primary}>
              Enter my password
            </button>
          )}
          {canCode && (
            <button type="button" onClick={sendCode} disabled={busy} className={canPassword ? secondary : primary}>
              Email me a code
            </button>
          )}
          {!canPassword && !canCode && (
            <p className="text-sm text-gray-700">
              This account signs in another way.{" "}
              <button type="button" onClick={() => router.push("/sign-in/factor-one")} className={linkBtn}>
                Continue
              </button>
            </p>
          )}
        </div>
      )}

      {step === "password" && (
        <form onSubmit={submitPassword} className="space-y-4">
          {emailLine}
          <input type="email" autoComplete="username" value={email} readOnly hidden />
          <label className="block text-sm font-medium text-gray-800">
            Password
            <input
              type="password"
              required
              autoComplete="current-password"
              autoFocus
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={input}
            />
          </label>
          <button type="submit" disabled={busy || !password} className={primary}>
            Sign in
          </button>
          <div className="flex flex-wrap justify-between gap-2">
            {canCode && (
              <button type="button" onClick={sendCode} disabled={busy} className={linkBtn}>
                Email me a code instead
              </button>
            )}
            <button type="button" onClick={() => router.push("/sign-in/factor-one")} className={linkBtn}>
              Forgot password?
            </button>
          </div>
        </form>
      )}

      {(step === "code" || step === "device") && (
        <form onSubmit={submitCode} className="space-y-4">
          {emailLine}
          {notice && <p className="text-sm text-gray-700">{notice}</p>}
          <label className="block text-sm font-medium text-gray-800">
            Code
            <input
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              required
              autoFocus
              maxLength={6}
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
              className={`${input} tracking-widest`}
            />
          </label>
          <button type="submit" disabled={busy || code.length < 6} className={primary}>
            {step === "device" ? "Confirm" : "Sign in"}
          </button>
          <div className="flex flex-wrap justify-between gap-2">
            <button
              type="button"
              onClick={step === "device" ? () => signIn.mfa.sendEmailCode() : sendCode}
              disabled={busy}
              className={linkBtn}
            >
              Send a new code
            </button>
            {step === "code" && canPassword && (
              <button type="button" onClick={() => { setError(""); setStep("password"); }} className={linkBtn}>
                Use my password instead
              </button>
            )}
          </div>
        </form>
      )}

      {error && (
        <p role="alert" className="mt-4 rounded-md border border-red-200 bg-red-50 p-2 text-sm text-red-800">
          {error}
        </p>
      )}
    </div>
  );
}
