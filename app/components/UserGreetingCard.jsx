"use client";
import React, { useEffect, useState } from "react";
import { db } from "../databases/userData";

export default function UserGreetingCard() {
  const [greeting, setGreeting] = useState("Hello");
  const [fitnessMessage, setFitnessMessage] = useState("");

  const [user, setUser] = useState();

  useEffect(() => {
    async function fetchData() {
      const userObj = await db.user.get(1);
      setUser(userObj);
    }

    fetchData();
  }, []);

  useEffect(() => {
    const now = new Date();
    let g = "Good Morning";
    if (now.getHours() >= 12 && now.getHours() < 17) g = "Good Afternoon";
    else if (now.getHours() >= 17) g = "Good Evening";
    setGreeting(g);

    const idx = Math.floor(Math.random() * fitnessMessages.length);
    setFitnessMessage(fitnessMessages[idx]);
  }, []);

  return (
    <div className="w-full h-15 flex items-center gap-4 sticky top-0 z-20 bg-main pb-3">
      <div className="aspect-square h-10 bg-gray-400 rounded-full"></div>
      <div>
        <p className="font-bold">
          {greeting}, {user?.name || "User"}!
        </p>
        <p className="text-sm text-unselected">{fitnessMessage}</p>
      </div>
    </div>
  );
}

const fitnessMessages = [
  /* ... */
];
