import type { Metadata } from "next";
import AuthPage from "../../components/AuthPage";

export const metadata: Metadata = { title: "Sign in · Permivo" };
export const dynamic = "force-dynamic";

export default async function SignInPage({ params }: { params: Promise<{ "sign-in"?: string[] }> }) {
  const rest = (await params)["sign-in"] ?? [];
  // /sign-in shows the email-first form; deeper steps (Google return, password reset, 2FA) use Clerk's form.
  return <AuthPage mode="sign-in" clerkStep={rest.length > 0} />;
}
