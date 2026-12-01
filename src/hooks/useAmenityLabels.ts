import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { ruTokenCount, ruTokenId } from "@/lib/ruAmenities";

/**
 * Guest-facing amenity/facility labels. Stored lists mix free-text labels with
 * channel dictionary tokens (`ru:<id>[:<count>]`); guests must never see the
 * raw tokens. Tokens resolve to their dictionary name; unresolved tokens are
 * hidden rather than shown as codes.
 */
export function useAmenityLabels(values: unknown): string[] {
  const list = Array.isArray(values) ? values.filter((v): v is string => typeof v === "string" && v.trim() !== "") : [];
  const ids = [...new Set(list.map(ruTokenId).filter((n): n is number => n !== null))].sort((a, b) => a - b);

  const { data: names } = useQuery({
    queryKey: ["amenity-labels", ids],
    enabled: ids.length > 0,
    staleTime: 60 * 60 * 1000,
    queryFn: async () => {
      const { data, error } = await supabase.from("ru_amenities").select("id, name").in("id", ids);
      if (error) throw error;
      return new Map((data ?? []).map((r: { id: number; name: string }) => [r.id, r.name]));
    },
  });

  const out: string[] = [];
  const seen = new Set<string>();
  for (const raw of list) {
    const id = ruTokenId(raw);
    let label: string | undefined;
    if (id === null) label = raw.trim();
    else {
      const name = names?.get(id);
      if (!name) continue;
      const count = ruTokenCount(raw);
      label = count > 1 ? `${name} (${count})` : name;
    }
    const key = label.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(label);
  }
  return out;
}
