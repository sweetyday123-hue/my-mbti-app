"use client";

import { useEffect, useState } from "react";
import { supabase, MBTI_RESULTS_TABLE } from "@/lib/supabase/client";

export default function ParticipantBanner() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function fetchCount() {
      const { count: totalCount } = await supabase
        .from(MBTI_RESULTS_TABLE)
        .select("*", { count: "exact", head: true });

      if (isMounted) setCount(totalCount ?? 0);
    }

    fetchCount();

    const channel = supabase
      .channel("mbti_results_realtime")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: MBTI_RESULTS_TABLE },
        () => {
          setCount((prev) => (prev === null ? 1 : prev + 1));
        }
      )
      .subscribe();

    return () => {
      isMounted = false;
      supabase.removeChannel(channel);
    };
  }, []);

  return (
    <div className="flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-cyan-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 sm:text-base">
      <span className="text-lg">👥</span>
      <span>
        이미{" "}
        <strong className="font-extrabold">
          {count === null ? "···" : count.toLocaleString()}
        </strong>
        명의 동료들이 자신의 부캐를 확인했어요!
      </span>
    </div>
  );
}
