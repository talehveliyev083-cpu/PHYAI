import SupabaseCheck from "@/components/supabase-check";

export default function SupabaseTestPage() {
  return (
    <main className="min-h-screen bg-[#080d18] p-6 text-white">
      <h1 className="mb-4 text-lg font-semibold">
        PHYAI — Supabase test
      </h1>
      <SupabaseCheck />
    </main>
  );
}
