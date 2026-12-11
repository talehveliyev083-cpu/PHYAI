
"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function signInWithGoogle() {
    setLoading(true);
    setError("");

    const supabase = createClient();

    if (!supabase) {
      setError("Supabase bağlantısı tapılmadı.");
      setLoading(false);
      return;
    }

    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/dashboard`,
      },
    });

    if (error) {
      setError(error.message);
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#080d18] p-5 text-white">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#0d1626] p-8 text-center">
        <div className="mb-5 text-3xl font-bold tracking-[0.2em] text-blue-300">
          PHYAI
        </div>

        <h1 className="text-xl font-semibold">
          Welcome to PHYAI
        </h1>

        <p className="mt-2 text-sm text-slate-400">
          Sign in to manage your YouTube channel.
        </p>

        <button
          onClick={signInWithGoogle}
          disabled={loading}
          className="mt-8 w-full rounded-xl bg-white px-5 py-3 font-semibold text-slate-900 disabled:opacity-50"
        >
          {loading ? "Connecting..." : "Continue with Google"}
        </button>

        {error && (
          <p className="mt-4 text-sm text-red-400">{error}</p>
        )}

        <p className="mt-6 text-xs text-slate-500">
          Secure sign-in powered by Google and Supabase.
        </p>
      </div>
    </main>
  );
}
