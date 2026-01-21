"use client";

import { useEffect } from "react";
import { App } from "@capacitor/app";
import { useRouter, usePathname } from "next/navigation";

export default function BackButtonHandler() {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const handler = App.addListener("backButton", () => {
      if (pathname === "/") {
        App.exitApp(); // Exit only on root
      } else {
        router.back(); // Navigate back
      }
    });

    return () => {
      handler.remove();
    };
  }, [router, pathname]);

  return null;
}
