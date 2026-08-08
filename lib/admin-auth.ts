import { NextRequest } from "next/server";
import { getPublicServerClient } from "./supabase";

export async function requireAdmin(request: NextRequest) {
  const token = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  const client = getPublicServerClient();
  if (!token || !client) return null;
  const { data, error } = await client.auth.getUser(token);
  if (error || !data.user?.email) return null;
  const allowed = (process.env.ADMIN_EMAILS || "")
    .split(",").map((email) => email.trim().toLowerCase()).filter(Boolean);
  return allowed.includes(data.user.email.toLowerCase()) ? data.user : null;
}
