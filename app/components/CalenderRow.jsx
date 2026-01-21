import { off } from "node:cluster";
import React from "react";

function CalenderRow({ children }) {
  const days = Array.from({ length: 5 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + (i - 2)); // -2, -1, 0, +1, +2
    return date;
  });

  return (
    <div className="w-full flex flex-row gap-2">
      {days.map((day, index) => (
        <CalenderDay day={day} key={index} />
      ))}
    </div>
  );
}

function CalenderDay({ day, date }) {
  let dayNumber = day.toLocaleDateString("en-US", {
    weekday: "short",
  });

  date = day.getDate();

  return (
    <div
      className={`w-19 h-full ${
        isToday(day) ? "bg-green-500 text-black" : "text-unselected"
      } rounded-[10px] flex justify-between items-center flex-col p-2`}
    >
      <p className="uppercase font-bold text-sm">{dayNumber}</p>
      <p className="uppercase font-extrabold text-md">{date}</p>
    </div>
  );
}

function isToday(date) {
  const today = new Date();

  return (
    date.getFullYear() === today.getFullYear() &&
    date.getMonth() === today.getMonth() &&
    date.getDate() === today.getDate()
  );
}

export default CalenderRow;
