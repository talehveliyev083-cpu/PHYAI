"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function SupabaseCheck() {
  const [status, setStatus] = useState("Supabase bağlantısı yoxlanılır...");

  useEffect(() => {
    const supabase = createClient();

    if (!supabase) {
      setStatus("Supabase açarları tapılmadı.");
      return;
    }

    supabase
      .from("profiles")
      .select("id")
      .limit(1)
      .then(({ error }) => {
        setStatus(
          error
            ? `Supabase xətası: ${error.message}`
            : "Supabase bağlantısı işləyir."
        );
      });
  }, []);

  return (
    <div className="mb-4 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-xs text-slate-300">
      {status}
    </div>
  );
}
