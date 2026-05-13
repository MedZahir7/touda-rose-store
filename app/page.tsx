import { supabase } from "@/lib/supabase";

export default function Home() {
  console.log("🔥 Supabase connected:", supabase);

  return (
    <main className="p-10">
      <h1>🔥 Supabase Test Page</h1>
    </main>
  );
}