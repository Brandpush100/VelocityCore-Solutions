import { createClient } from "@supabase/supabase-js";
import { config } from "dotenv";
import { resolve } from "path";

// Load .env from project root
config({ path: resolve(import.meta.dirname, "..", ".env") });

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceRoleKey) {
  console.error("Missing Supabase credentials. Check .env file.");
  process.exit(1);
}

export const supabase = createClient(supabaseUrl, supabaseServiceRoleKey, {
  auth: { persistSession: false },
});

// Also export an anon client for frontend-facing operations
export const supabaseAnon = createClient(
  supabaseUrl,
  process.env.SUPABASE_ANON_KEY!,
  { auth: { persistSession: false } }
);

export async function testConnection(): Promise<boolean> {
  try {
    const { data, error } = await supabase
      .from("_prisma_migrations")
      .select("*")
      .limit(1)
      .maybeSingle();

    if (error && (error.code === "42P01" || error.code === "PGRST205")) {
      // Table doesn't exist yet — that's fine, connection works
      console.log("✓ Supabase connected (no tables yet)");
      return true;
    }

    if (error) throw error;
    console.log("✓ Supabase connected");
    return true;
  } catch (err) {
    console.error("✗ Supabase connection failed:", err);
    return false;
  }
}
