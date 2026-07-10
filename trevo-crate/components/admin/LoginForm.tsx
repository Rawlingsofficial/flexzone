"use client";

import { useActionState } from "react";
import { login, type LoginState } from "@/lib/actions/auth";

const initialState: LoginState = {};

export function LoginForm() {
  const [state, formAction, pending] = useActionState(login, initialState);

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <label className="block">
        <span className="font-body text-sm font-medium text-white">Email</span>
        <input
          type="email"
          name="email"
          required
          autoComplete="username"
          className="mt-1 w-full rounded border border-charcoal bg-charcoal/40 px-3 py-2 font-body text-sm text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        />
      </label>
      <label className="block">
        <span className="font-body text-sm font-medium text-white">Password</span>
        <input
          type="password"
          name="password"
          required
          autoComplete="current-password"
          className="mt-1 w-full rounded border border-charcoal bg-charcoal/40 px-3 py-2 font-body text-sm text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        />
      </label>

      {state.error && <p className="font-body text-sm text-red-400">{state.error}</p>}

      <button
        type="submit"
        disabled={pending}
        className="mt-2 rounded bg-brand px-5 py-2.5 font-heading text-sm font-bold uppercase tracking-wide text-ink transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {pending ? "Signing in..." : "Sign In"}
      </button>
    </form>
  );
}
