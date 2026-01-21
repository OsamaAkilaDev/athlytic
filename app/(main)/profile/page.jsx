"use client";
import React, { useEffect, useState } from "react";
import {
  PencilEdit01Icon,
  Settings01Icon,
  ArrowRight01Icon,
} from "hugeicons-react";
import ProfileInfo from "../../components/ProfileInfo";
import { calculateLifetimeStats, db } from "../../databases/userData";
import { calculateAge } from "../../utils/dateFormatting";

function Profile() {
  const [user, setUser] = useState();
  const [lifetimeStats, setLifetimeStats] = useState({});

  useEffect(() => {
    async function fetchData() {
      const userObj = await db.user.get(1);
      setUser(userObj);

      const stats = await calculateLifetimeStats();
      setLifetimeStats(stats);
    }

    fetchData();
  }, []);
  return (
    <>
      <div className="flex justify-between">
        <p className="font-bold text-lg mb-2">Profile</p>
        <button>
          <PencilEdit01Icon />
        </button>
      </div>

      {/* <div className="w-full h-0.5 bg-main-200 rounded-full mt-1.5 mb-8"></div> */}

      <ProfileInfo
        name={user?.name}
        joinDate={user?.joinDate}
        height={user?.height}
        weight={user?.weight}
        age={calculateAge(user?.birthday)}
        steps={lifetimeStats?.steps}
        calories={lifetimeStats?.calories}
        workouts={lifetimeStats?.workouts}
        distance={lifetimeStats?.distanceCovered}
      />

      <button className="w-full flex text-unselected p-3 mt-2 bubble justify-between">
        <div className="flex gap-2.5 items-center">
          <Settings01Icon size={22} />
          <p className="text-white">Account Settings</p>
        </div>
        <ArrowRight01Icon size={22} />
      </button>
    </>
  );
}

export default Profile;
