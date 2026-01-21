"use client";
import UserGreeingCard from "../components/UserGreetingCard";
import { FavouriteIcon } from "hugeicons-react";
import WorkoutsCarousel from "../components/WorkoutsCarousel";
import SmallStatBox from "../components/SmallStatBox";
import WorkoutCard from "../components/WorkoutCard";
import { useSteps } from "../hooks/useSteps";
import { useEffect } from "react";
import { saveTodaysSteps } from "../databases/userData";
import WaterIntakeWidget from "../components/WaterIntakeWidget";
import StepCountWidget from "../components/StepCountWidget";
import CaloriesBurntWidget from "../components/CaloriesBurntWidget";
import SleepHoursWidget from "../components/SleepHoursWidget";

export default function Home() {
  const { steps } = useSteps(30_000);

  useEffect(() => {
    saveTodaysSteps(steps);
  }, [steps]);

  return (
    <>
      <UserGreeingCard />
      <p className="font-bold text-lg">Today's Progress</p>
      <div className="w-full mt-2 flex gap-2 flex-col">
        <StepCountWidget stepsCount={steps} />
        <div className="w-full flex gap-2 flex-row">
          <WaterIntakeWidget />
          <SleepHoursWidget />
        </div>
        <CaloriesBurntWidget />
      </div>

      <WorkoutsCarousel title="Recommended Workouts" href="/train">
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
      </WorkoutsCarousel>
    </>
  );

  function HeartBox() {
    return (
      <SmallStatBox
        title="Heart Rate"
        Icon={FavouriteIcon}
        color="#ffa2a2"
        bg="#9f0712"
        btnColor="#c10007"
        btnText="Measure"
      >
        <p className="text-lg">
          128
          <span className="ml-1.5 text-unselected text-sm">bpm</span>
        </p>
      </SmallStatBox>
    );
  }
}
