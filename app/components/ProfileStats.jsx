import React from "react";
import SmallStatBox from "./SmallStatBox";
import {
  FireIcon,
  RunningShoesIcon,
  WorkoutSportIcon,
  MapingIcon,
} from "hugeicons-react";

function ProfileStats({ steps = 0, calories = 0, workouts = 0, distance = 0 }) {
  return (
    <div className="flex flex-col gap-3 w-full">
      <p className="font-bold text-lg w-full -mb-1.5">Lifetime Stats</p>
      <div className="w-full grid grid-cols-2 gap-2">
        <TotalStepsBox steps={steps} />
        <TotalCalorieBox calories={calories} />
        <TotalWorkoutsBox workouts={workouts} />
        <TotalDistanceBox distance={distance} />
      </div>
    </div>
  );
}

function TotalStepsBox({ steps }) {
  return (
    <SmallStatBox
      title="Steps"
      Icon={RunningShoesIcon}
      color="#22C55E"
      bg="#14532D"
    >
      <p className="text-lg">
        {steps}
        <span className="ml-1.5 text-unselected text-sm">Steps</span>
      </p>
    </SmallStatBox>
  );
}

function TotalCalorieBox({ calories }) {
  return (
    <SmallStatBox title="Calories" Icon={FireIcon} color="#fb923c" bg="#7c2d12">
      <p className="text-lg">
        {calories}
        <span className="ml-1.5 text-unselected text-sm">kcal</span>
      </p>
    </SmallStatBox>
  );
}

function TotalWorkoutsBox({ workouts }) {
  return (
    <SmallStatBox
      title="Workouts"
      Icon={WorkoutSportIcon}
      color="#dab2ff"
      bg="#59168b"
    >
      <p className="text-lg">
        {workouts}
        <span className="ml-1.5 text-unselected text-sm">Workouts</span>
      </p>
    </SmallStatBox>
  );
}

function TotalDistanceBox({ distance }) {
  return (
    <SmallStatBox
      title="Distance"
      Icon={MapingIcon}
      color="#8ec5ff"
      bg="#1c398e"
    >
      <p className="text-lg">
        {distance}
        <span className="ml-1.5 text-unselected text-sm">km</span>
      </p>
    </SmallStatBox>
  );
}

export default ProfileStats;
