import React from "react";

function WorkoutCard({ src, title, type, calories, diffulty }) {
  return (
    <div className="min-w-80 rounded-lg flex flex-col border">
      <div className="w-full h-47 relative">
        <div className="absolute w-full p-2 flex gap-2 items-center">
          <p
            style={{ backgroundColor: "#000000c2" }}
            className="font-bold opacity-80 py-0.5 text-[13px] px-1.5 rounded-sm"
          >
            {diffulty}
          </p>
          <p
            style={{ backgroundColor: "#000000c2" }}
            className="font-bold opacity-80 py-0.5 text-[13px] px-1.5 rounded-sm"
          >
            {calories}
          </p>
        </div>

        <img src={src} className="w-full h-full rounded-t-md" />
      </div>

      <div className="w-full flex-1 bg-main-100 rounded-b-md p-3.5">
        <p className="text-md font-bold">{title}</p>
        <p className="text-unselected text-sm font-medium">{type}</p>
        <button className="w-full h-8 rounded-sm font-bold text-[15px] text-black mt-2.5 bg-orange-400">
          Start Workout
        </button>
      </div>
    </div>
  );
}
export default WorkoutCard;
