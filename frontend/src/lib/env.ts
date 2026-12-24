import { z } from "zod";

// Sign-in and account features are off unless this is explicitly "true".
export const authEnabled = process.env.NEXT_PUBLIC_AUTH_ENABLED === "true";

const envSchema = z.object({
  NEXT_PUBLIC_SUPABASE_URL: z.string().url(),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().min(1),
  NEXT_PUBLIC_API_BASE_URL: z.string().url(),
});

const parsed = envSchema.safeParse({
  // Placeholders let the app build and run without a Supabase project.
  NEXT_PUBLIC_SUPABASE_URL: authEnabled
    ? process.env.NEXT_PUBLIC_SUPABASE_URL
    : "https://placeholder.supabase.co",
  NEXT_PUBLIC_SUPABASE_ANON_KEY: authEnabled
    ? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    : "auth-disabled",
  NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL,
});

if (!parsed.success) {
  throw new Error(
    `Invalid environment configuration: ${parsed.error.issues
      .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
      .join(", ")}`
  );
}

export const env = parsed.data;
