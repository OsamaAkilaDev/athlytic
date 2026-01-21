import React from "react";
import CalenderRow from "../../components/CalenderRow";
import CalorieIntake from "../../components/CalorieIntake";
import { getAllCalories } from "../../constants/meals";
import MealSpecs from "../../components/MealSpecs";

export default function Diet() {
  return (
    <>
      <div className="flex flex-col h-full w-full">
        <p className="font-bold text-lg mb-2">Diet Tracker</p>
        <CalenderRow />
        <div className="w-full h-px bg-main-200 my-4"></div>
        <CalorieIntake currentIntake={getAllCalories()} goalIntake={2000} />
        <MealSpecs />
      </div>
    </>
  );
}
