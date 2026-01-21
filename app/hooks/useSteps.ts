"use client";

import { useEffect, useState } from "react";
import { Backgroundstep } from "capacitor-background-step";

type StepsStatus = "idle" | "no-permission" | "running" | "error";

export function useSteps(pollMs = 30_000) {
  const [steps, setSteps] = useState<number | null>(null);
  const [status, setStatus] = useState<StepsStatus>("idle");
  const [error, setError] = useState<unknown>(null);

  useEffect(() => {
    let cancelled = false;
    let interval: ReturnType<typeof setInterval> | undefined;

    async function init() {
      try {
        const perm = await Backgroundstep.checkAndRequestPermission();
        if (!perm?.granted) {
          if (!cancelled) setStatus("no-permission");
          return;
        }

        await Backgroundstep.serviceStart();
        if (!cancelled) setStatus("running");

        const refresh = async () => {
          const today = await Backgroundstep.getToday();
          if (!cancelled) setSteps(today?.count ?? 0);
        };

        await refresh();
        interval = setInterval(refresh, pollMs);
      } catch (e) {
        if (!cancelled) {
          setStatus("error");
          setError(e);
        }
      }
    }

    init();

    return () => {
      cancelled = true;
      if (interval) clearInterval(interval);
    };
  }, [pollMs]);

  return { steps, status, error };
}
