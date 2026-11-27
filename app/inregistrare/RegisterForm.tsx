"use client";

import Link from "next/link";
import { useActionState } from "react";
import { registerAction } from "@/lib/auth-actions";
import { buttonClass, errorClass, inputClass, labelClass, linkClass } from "../components/auth/styles";

export default function RegisterForm() {
  const [state, formAction, pending] = useActionState(registerAction, undefined);

  return (
    <form action={formAction} className="flex flex-col gap-5">
      {state?.error && <p className={errorClass}>{state.error}</p>}

      <div>
        <label htmlFor="name" className={labelClass}>Nume</label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          required
          defaultValue={state?.values?.name}
          className={inputClass}
        />
      </div>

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
          autoComplete="new-password"
          minLength={8}
          required
          className={inputClass}
        />
        <p className="mt-1 text-xs text-gray-500">Minim 8 caractere.</p>
      </div>

      <div>
        <label htmlFor="confirm" className={labelClass}>Confirmă parola</label>
        <input
          id="confirm"
          name="confirm"
          type="password"
          autoComplete="new-password"
          minLength={8}
          required
          className={inputClass}
        />
      </div>

      <button type="submit" disabled={pending} className={`${buttonClass} mt-2`}>
        {pending ? "Se creează contul..." : "Creează cont"}
      </button>

      <p className="text-center text-sm text-gray-600">
        Ai deja cont?{" "}
        <Link href="/autentificare" className={linkClass}>
          Autentifică-te
        </Link>
      </p>
    </form>
  );
}
