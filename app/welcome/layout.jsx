"use client";
import React, { useEffect } from "react";
import { isUserInitialized } from "../databases/userData";
import { redirect, useRouter } from "../../node_modules/next/navigation";

function layout({ children }) {
  const router = useRouter();
  useEffect(() => {
    async function checkUser() {
      if (await isUserInitialized()) router.replace("/");
    }
    checkUser();
  }, []);
  return <div className="h-full w-full overflow-scroll">{children}</div>;
}

export default layout;
