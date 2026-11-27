"use client";

import Link from "next/link";
import { useActionState } from "react";
import { loginAction } from "@/lib/auth-actions";
import { buttonClass, errorClass, inputClass, labelClass, linkClass } from "../components/auth/styles";

export default function LoginForm({ callbackUrl }: { callbackUrl?: string }) {
  const [state, formAction, pending] = useActionState(loginAction, undefined);

  return (
    <form action={formAction} className="flex flex-col gap-5">
      {/* Remembers where to go after login; checked again on the server. */}
      <input type="hidden" name="callbackUrl" value={callbackUrl ?? ""} />

      {state?.error && <p className={errorClass}>{state.error}</p>}

      <div>
        <label htmlFor="email" className={labelClass}>Email</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          defaultValue={state?.values?.email}
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="password" className={labelClass}>Parolă</label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className={inputClass}
        />
      </div>

      <button type="submit" disabled={pending} className={`${buttonClass} mt-2`}>
        {pending ? "Se verifică..." : "Intră în cont"}
      </button>

      <p className="text-center text-sm text-gray-600">
        Nu ai cont?{" "}
        <Link href="/inregistrare" className={linkClass}>
          Creează unul
        </Link>
      </p>
    </form>
  );
}
