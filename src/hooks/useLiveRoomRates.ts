import { useQuery } from "@tanstack/react-query";
import { addDays, format } from "date-fns";
import { fetchLiveRates, type LivePropertyRates } from "@/lib/pmsLiveAvailability";

/**
 * Guest-facing "from" prices come from the live rate plans (orchestrator) for
 * every property type; stored base/wizard rates are only a fallback while this
 * loads or when the live lookup fails.
 */
export function useLiveRoomRates(propertyId: string | null | undefined, externalSystem: string | null | undefined) {
  const start = format(new Date(), "yyyy-MM-dd");
  const end = format(addDays(new Date(), 30), "yyyy-MM-dd");
  const { data } = useQuery<LivePropertyRates>({
    queryKey: ["live-room-rates", propertyId, start],
    enabled: !!propertyId,
    staleTime: 5 * 60 * 1000,
    queryFn: () => fetchLiveRates(propertyId as string, externalSystem ?? null, start, end),
  });
  return (roomId?: string | null, roomName?: string | null, linkedId?: string | null): number | null => {
    const n = roomName?.trim().toLowerCase();
    const hit = data?.rooms.find((r) =>
      (roomId && r.roomTypeId === roomId) || (linkedId && r.roomTypeId === linkedId) || (n && r.roomName?.trim().toLowerCase() === n));
    return hit?.minRate && hit.minRate > 0 ? hit.minRate : null;
  };
}
