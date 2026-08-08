import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-auth";
import { getSiteContent } from "@/lib/content-store";
import { SiteContent } from "@/lib/default-content";
import { getAdminClient } from "@/lib/supabase";

export async function GET() {
  return NextResponse.json(await getSiteContent());
}

export async function PUT(request: NextRequest) {
  if (!(await requireAdmin(request))) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const supabase = getAdminClient();
  if (!supabase) return NextResponse.json({ error: "Database is not configured" }, { status: 503 });
  const content = (await request.json()) as SiteContent;
  if (!content?.profile?.displayName || !Array.isArray(content.skills) || !Array.isArray(content.projects)) {
    return NextResponse.json({ error: "Invalid content" }, { status: 400 });
  }
  const { error } = await supabase.from("site_content").upsert({ id: "main", content, updated_at: new Date().toISOString() });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
