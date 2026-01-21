"use client";
import React, { useEffect } from "react";
import NavigationBar from "../components/NavigationBar";
import { useRouter } from "../../node_modules/next/navigation";
import { isUserInitialized } from "../databases/userData";

function layout({ children }) {
  const router = useRouter();
  useEffect(() => {
    async function checkUser() {
      if (!(await isUserInitialized())) router.push("/welcome");
    }
    checkUser();
  }, []);

  return (
    <div className="h-full w-full overflow-scroll pb-25">
      {children}
      <NavigationBar />
    </div>
  );
}

export default layout;
