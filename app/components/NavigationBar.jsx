"use client";
import React from "react";
import {
  Analytics01Icon,
  BotIcon,
  MenuSquareIcon,
  UserIcon,
  VegetarianFoodIcon,
  WorkoutSportIcon,
} from "hugeicons-react";
import { usePathname } from "next/navigation";
import Link from "next/link";

function NavigationBar() {
  const path = usePathname().split("/");

  console.log("Current path:", path[path.length - 1]);
  return (
    <div className="fixed bottom-0 left-0 w-full h-25 bg-main pt-5">
      <div className="w-full h-15 flex justify-center items-center gap-4 px-4">
        <div className="flex gap-8 w-full justify-center">
          <NavButton name="Menu" Icon={MenuSquareIcon} value="" />
          <NavButton name="Train" Icon={WorkoutSportIcon} value="train" />
        </div>

        <Link
          href="/chat-bot"
          className="bg-amber-400 h-15 w-15 rounded-full mb-3 flex items-center justify-center"
        >
          <BotIcon size={30} className="m-4 text-gray-700" />
        </Link>

        <div className="flex gap-8 w-full justify-center">
          <NavButton name="Diet" Icon={VegetarianFoodIcon} value="diet" />
          <NavButton name="Profile" Icon={UserIcon} value="profile" />
        </div>
      </div>
    </div>
  );

  function NavButton({ Icon, name, value }) {
    return (
      <Link
        href={`/${value}`}
        className={`flex flex-col items-center gap-1.5 ${
          value === path[path.length - 1] ? "text-white" : "text-unselected"
        }`}
      >
        <Icon size={24} />
        {/* <p className="text-xs">{name}</p> */}
      </Link>
    );
  }
}

export default NavigationBar;
