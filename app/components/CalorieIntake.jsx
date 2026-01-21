import React from "react";

function CalorieIntake({ currentIntake, goalIntake }) {
  let progress = Math.min(currentIntake / goalIntake, 1) * 100;
  let extraProgress =
    Math.min(Math.abs(goalIntake - currentIntake) / goalIntake, 1) * 100;
  let caloriesLeft = goalIntake - currentIntake;
  return (
    <div className="">
      <p className="text-unselected font-bold">Calorie Intake</p>
      <div className="flex flex-row justify-between items-center">
        <p className="text-2xl font-bold">
          {currentIntake.toLocaleString()}
          <span className="text-lg ml-1.5 text-unselected">kcal</span>
        </p>

        <div className="flex flex-col items-end">
          <p className="text-sm text-unselected font-bold">
            Goal: {goalIntake.toLocaleString()} kcal
          </p>

          {caloriesLeft >= 0 ? (
            <p className="text-md text-green-500 font-bold">
              {`${caloriesLeft.toLocaleString()} kcal left`}
            </p>
          ) : (
            <p className="text-md text-red-500 font-bold">
              {Math.abs(caloriesLeft).toLocaleString()} kcal extra
            </p>
          )}
        </div>
      </div>

      <div className="w-full h-2 rounded-full bg-main-200 mt-1.5">
        <div
          style={{ width: `${progress}%` }}
          className="h-full bg-green-500 rounded-full"
        >
          {caloriesLeft < 0 && (
            <div
              style={{ width: `${extraProgress}%` }}
              className="h-full bg-red-500 rounded-full"
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default CalorieIntake;
