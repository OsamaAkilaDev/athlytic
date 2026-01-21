import React from "react";

import ProfileStats from "./ProfileStats";

function ProfileInfo({
  name = "User",
  joinDate = "2026-01-12",
  height = "-",
  weight = "-",
  age = "-",
  steps,
  calories,
  workouts,
  distance,
}) {
  const joinDateFormatted = new Date(joinDate).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });

  return (
    <div className="w-full flex flex-col gap-4 justify-center items-center">
      <div className="w-25 aspect-square bg-unselected rounded-full">
        <img
          src="/default_pfp.png"
          alt="profile picture"
          className="w-full h-full rounded-full"
        />
      </div>
      <div className="flex flex-col items-center">
        <p className="text-2xl font-bold">{name}</p>
        <p className="text-unselected">Member since {joinDateFormatted}</p>
      </div>

      <div className="bubble w-full h-21 flex justify-between py-4 mb-2">
        <MetricInfo name="Height" value={height} unit="cm" />

        <div className="w-0.5 h-full bg-main-200 rounded-full" />

        <MetricInfo name="Weight" value={weight} unit="kg" />

        <div className="w-0.5 h-full bg-main-200 rounded-full" />

        <MetricInfo name="Age" value={age} unit="yo" />
      </div>

      <ProfileStats
        steps={steps}
        calories={calories}
        workouts={workouts}
        distance={distance}
      />
    </div>
  );
}

function MetricInfo({ name, value, unit }) {
  return (
    <div className="flex flex-col items-center grow justify-center">
      <p className="text-unselected font-medium">{name}</p>
      <p className="font-bold">
        {value} <span>{unit}</span>
      </p>
    </div>
  );
}

export default ProfileInfo;
