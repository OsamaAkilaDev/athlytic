import React from "react";
import RoutineWorkout from "../../components/RoutineWorkout";
import FeaturedWorkouts from "../../components/FeaturedWorkouts";

export default function Train() {
  return (
    <>
      <p className="font-bold text-lg mb-2">Active Workout Plans</p>

      <RoutineWorkout
        src="/excercises/Cardio.png"
        title="1000-Cal HIIT & Strength"
        currentWeek={2}
        goalWeek={4}
        currentDay={3}
        currentSession={5}
        totalSessions={12}
        type="HIIT • Strength • Cardio"
      />

      <FeaturedWorkouts />
    </>
  );
}
