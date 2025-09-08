import { useEffect } from "react";
import { useRouter } from "next/router";
import { createClient } from "@supabase/supabase-js";
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
);
export default function Callback() {
  const router = useRouter();
  useEffect(() => {
    // After redirect, Supabase handles session via cookies. Just redirect to dashboard.
    router.replace("/dashboard/premium");
  }, []);
  return <div className="p-6">Signing in...</div>;
}
