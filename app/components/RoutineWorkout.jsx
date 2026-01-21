import React from "react";

function RoutineWorkout({
  src,
  title,
  currentWeek,
  goalWeek,
  currentDay,
  currentSession,
  totalSessions,
  type,
}) {
  let progress = (currentSession / totalSessions) * 100;
  return (
    <div className="w-full rounded-lg flex flex-col border">
      <div className="w-full h-47 relative">
        <img src={src} className="w-full h-full rounded-t-md" />
      </div>

      <div className="w-full flex-1 bg-main-100 rounded-b-md p-3.5">
        <p className="text-md font-bold">{title}</p>
        <p className="text-unselected text-sm font-medium">
          Week {currentWeek} of {goalWeek} &bull; Day {currentDay}
        </p>

        <div className="mt-1.5 flex justify-between items-center font-bold">
          <p className="text-sm text-white ">
            {Math.round(progress)}% Complete
          </p>
          <p className="text-sm text-unselected font-medium">
            {currentSession}/{totalSessions} Sessions
          </p>
        </div>

        <div className="w-full rounded-full mt-1.5 bg-main-200 h-1.5">
          <div
            className={`h-full bg-orange-400 rounded-full`}
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        <button className="w-full h-8 rounded-sm font-bold text-[15px] text-black mt-2.5 bg-orange-400">
          {progress > 0 ? "Resume Workout" : "Start Workout"}
        </button>
      </div>
    </div>
  );
}

export default RoutineWorkout;
