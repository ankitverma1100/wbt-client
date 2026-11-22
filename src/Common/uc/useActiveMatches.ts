import { useEffect, useState } from "react";
import { useActiveMatchQuery } from "../../store/service/odds/oddsServices";
import { useActiveEventMutation } from "../../store/service/userServices/userServices";

/** Active matches for this user: match list joined with the user's active events. */
export const useActiveMatches = () => {
  const [activeMatches, setActiveMatches] = useState<any[]>([]);
  const { data, isLoading } = useActiveMatchQuery();
  const [getActiveEvent, { data: activeEvent }] = useActiveEventMutation();
  const token = localStorage.getItem("client-token");

  useEffect(() => {
    if (token) getActiveEvent();
  }, [token]);

  useEffect(() => {
    if (!data || !activeEvent) return;

    const joined = data?.data
      ?.flatMap((item: any) =>
        activeEvent.data
          .filter((event: any) => event?.eventId === item?.matchId)
          .map((event: any) => ({ ...item, active: event.active }))
      )
      ?.filter((match: any) => match?.active)
      ?.sort((a: any, b: any) => {
        // Keep "Twenty20 Big Bash" on top, otherwise sort by start time.
        if (a.matchName === "Twenty20 Big Bash") return -1;
        if (b.matchName === "Twenty20 Big Bash") return 1;
        return new Date(a.openDate).getTime() - new Date(b.openDate).getTime();
      });

    setActiveMatches(joined || []);
  }, [activeEvent, data]);

  return { activeMatches, isLoading: isLoading || (!activeEvent && !!token) };
};
