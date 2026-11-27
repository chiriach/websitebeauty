"use server";

import bcrypt from "bcryptjs";
import { AuthError } from "next-auth";
import { signIn, signOut } from "@/auth";
import { db } from "@/lib/db";

// What the forms get back when something is wrong.
export type AuthFormState =
  | { error: string; values?: { name?: string; email?: string } }
  | undefined;

// Where users land after logging in or creating an account (if no other page was requested).
const AFTER_LOGIN = "/cont";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Only allow redirects to pages on this website (e.g. "/cont"), never to other sites.
function safeRedirect(value: FormDataEntryValue | null): string {
  const path = typeof value === "string" ? value : "";
  if (path.startsWith("/") && !path.startsWith("//") && !path.startsWith("/\\")) return path;
  return AFTER_LOGIN;
}

export async function registerAction(
  _prev: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const confirm = String(formData.get("confirm") ?? "");
  const values = { name, email };

  if (!name) return { error: "Te rugăm să completezi numele.", values };
  if (!EMAIL_PATTERN.test(email)) return { error: "Adresa de email nu este validă.", values };
  if (password.length < 8) return { error: "Parola trebuie să aibă cel puțin 8 caractere.", values };
  if (password !== confirm) return { error: "Parolele nu coincid.", values };

  const existing = await db.user.findUnique({ where: { email } });
  if (existing) return { error: "Există deja un cont cu acest email.", values };

  // Never store the real password, only its bcrypt hash.
  const passwordHash = await bcrypt.hash(password, 12);
  await db.user.create({ data: { name, email, password: passwordHash } });

  // Log the new user in straight away (this redirects on success).
  await signIn("credentials", { email, password, redirectTo: AFTER_LOGIN });
}

export async function loginAction(
  _prev: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const redirectTo = safeRedirect(formData.get("callbackUrl"));

  try {
    await signIn("credentials", { email, password, redirectTo });
  } catch (error) {
    if (error instanceof AuthError) {
      return { error: "Email sau parolă greșită.", values: { email } };
    }
    // On success signIn "throws" a redirect; let it through.
    throw error;
  }
}

export async function logoutAction() {
  await signOut({ redirectTo: "/" });
}
