import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import AuthCard from "../components/auth/AuthCard";
import LoginForm from "./LoginForm";

export const metadata: Metadata = {
  title: "Autentificare",
  robots: { index: false, follow: false },
};

export default async function AutentificarePage({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string }>;
}) {
  // Already logged in? Go straight to the account page.
  const session = await auth();
  if (session?.user) redirect("/cont");

  // The page the user wanted before being sent to login (e.g. /cont).
  const { callbackUrl } = await searchParams;

  return (
    <AuthCard
      title="Autentificare"
      subtitle="Intră în cont pentru a continua cursurile tale."
    >
      <LoginForm callbackUrl={callbackUrl} />
    </AuthCard>
  );
}
