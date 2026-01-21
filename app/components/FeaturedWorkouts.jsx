import {
  Dumbbell01Icon,
  FireIcon,
  MenuSquareIcon,
  WorkoutSportIcon,
  Yoga02Icon,
} from "hugeicons-react";
import React from "react";
import WorkoutCarousel from "../components/WorkoutsCarousel";
import WorkoutCard from "../components/WorkoutCard";

function FeaturedWorkouts() {
  return (
    <>
      <p className="font-bold text-lg mt-4 mb-2">Featured Workouts</p>

      <div className="w-full flex gap-1.5 overflow-scroll">
        <FilterButton title="All" Icon={MenuSquareIcon} isActive={true} />
        <FilterButton title="Cardio" Icon={FireIcon} />
        <FilterButton title="Strength" Icon={Dumbbell01Icon} />
        <FilterButton title="Core" Icon={WorkoutSportIcon} />
        <FilterButton title="Yoga" Icon={Yoga02Icon} />
      </div>

      <WorkoutCarousel href="/train/workouts">
        <WorkoutCard
          src="excercises/Plank.png"
          title="Planks (3 Sets of 2 minutes)"
          type="Strength and core stability"
          calories="30 kcal"
          diffulty="Hard"
        />

        <WorkoutCard
          src="excercises/PushUp.png"
          title="Push-Ups (3 Sets of 12 reps)"
          type="Strength and core stability"
          calories="10–20 kcal"
          diffulty="Medium"
        />

        <WorkoutCard
          src="excercises/GluteBridges.png"
          title="Glute Bridges (3 Sets of 12 reps)"
          type="Strength and core stability"
          calories="8–15 kcal"
          diffulty="Easy"
        />
      </WorkoutCarousel>
    </>
  );
}

function FilterButton({ title, Icon, isActive }) {
  let colorStyle = isActive
    ? "border-orange-400 text-black bg-orange-400"
    : "border-main-200 text-main-300";

  return (
    <div
      className={`h-full py-1 bg-main-100 px-2.5 ${colorStyle} border-2 border-solid rounded-full flex items-center justify-center gap-1.5 font-bold text-sm`}
    >
      <Icon size={16} />
      {title}
    </div>
  );
}
export default FeaturedWorkouts;
