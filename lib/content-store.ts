import { defaultContent, SiteContent } from "./default-content";
import { getAdminClient } from "./supabase";

export async function getSiteContent(): Promise<SiteContent> {
  const supabase = getAdminClient();
  if (!supabase) return defaultContent;
  const { data, error } = await supabase.from("site_content").select("content").eq("id", "main").maybeSingle();
  if (error || !data?.content) return defaultContent;
  return { ...defaultContent, ...(data.content as SiteContent) };
}
