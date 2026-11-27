import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import AuthCard from "../components/auth/AuthCard";
import RegisterForm from "./RegisterForm";

export const metadata: Metadata = {
  title: "Creează cont",
  robots: { index: false, follow: false },
};

export default async function InregistrarePage() {
  // Already logged in? No need to create another account.
  const session = await auth();
  if (session?.user) redirect("/cont");

  return (
    <AuthCard
      title="Creează cont"
      subtitle="Creează-ți un cont pentru a avea acces la cursurile online."
    >
      <RegisterForm />
    </AuthCard>
  );
}
