"use client";
import React from "react";
import meals, { getCaloriesOf } from "../constants/meals";
import {
  Bread04Icon,
  Hamburger01Icon,
  Pizza02Icon,
  BubbleTea02Icon,
} from "hugeicons-react";

function MealSpecs() {
  return (
    <div className="flex flex-col gap-3 mt-5 overflow-auto pr-2 flex-1">
      <Meal
        title="Breakfast"
        Icon={Bread04Icon}
        color="#ffb86a"
        bg="#82181a"
        range="500"
        meals={meals.breakfast}
      />

      <Meal
        title="Lunch"
        Icon={Hamburger01Icon}
        color="#05df72"
        bg="#0d542b"
        range="600"
        meals={meals.lunch}
      />

      <Meal
        title="Dinner"
        Icon={Pizza02Icon}
        color="#73d4ff"
        bg="#024a70"
        range="600"
        meals={meals.dinner}
      />

      <Meal
        title="Extra"
        Icon={BubbleTea02Icon}
        color="#c27aff"
        bg="#59168b"
        range="500"
        meals={meals.extras}
      />
    </div>
  );
}

function Meal({ title, Icon, color, bg, range, meals }) {
  let totalCalories = getCaloriesOf(meals);
  return (
    <div className="w-full bg-main-100 p-4 border-2 border-main-200 rounded-lg">
      <div className="flex items-center gap-3.5 justify-between">
        <div className="flex items-center gap-3.5">
          <div
            style={{ color: color, backgroundColor: bg }}
            className="p-1.5 rounded-md"
          >
            <Icon />
          </div>
          <div className="">
            <p className="font-bold">{title}</p>
            <p className="font-bold text-sm text-unselected">
              Advised: {range} kcal
            </p>
          </div>
        </div>

        <p
          className={`font-bold ${totalCalories == 0 ? "text-unselected" : ""}`}
        >
          {totalCalories} kcal
        </p>
      </div>

      {meals.length > 0 && (
        <>
          <div className="w-full h-0.5 bg-main-200 rounded-full my-4"></div>

          <div className="flex flex-col gap-3.5">
            {meals.map((meal, index) => (
              <div className="flex justify-between items-center" key={index}>
                <div>
                  <p className="text-sm">{meal.name}</p>
                  <p className="text-sm text-unselected">{meal.serving}</p>
                </div>

                <p>{meal.calories}</p>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default MealSpecs;
