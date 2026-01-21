import React, { useEffect, useState } from "react";
import { SleepingIcon } from "hugeicons-react";
import { getPropertyOfDate, setPropertyOfDate } from "../databases/userData";

function SleepHoursWidget() {
  const [sleepTime, setSleepTime] = useState(0);

  useEffect(() => {
    async function fetchData() {
      const sleepTime = await getPropertyOfDate("sleepTime");
      setSleepTime(sleepTime);
    }
    fetchData();
  }, []);

  function submit(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const time = Number(formData.get("time"));

    if (time <= 0) return;

    setSleepTime((prev) => {
      const newTotal = prev + time;
      setPropertyOfDate("sleepTime", newTotal);
      return newTotal;
    });

    event.target.reset();
  }
  const hours = Math.floor(sleepTime);
  const minutes = Math.floor((sleepTime - hours) * 60);
  return (
    <div className="bg-main-100 flex-1 h-full rounded-xl p-3 border">
      <div className="flex flex-col justify-between gap-2 flex-1">
        <div className="flex items-center gap-2">
          <div className="min-w-8 min-h-8 rounded-full flex items-center justify-center bg-[#3a007a] text-[#ae65fc]">
            <SleepingIcon size={20} />
          </div>
          <p className="font-bold">Sleep time</p>
        </div>

        <div className="flex gap-1">
          <p className="text-lg">
            {hours}
            <span className="ml-0.5 text-unselected text-sm">h</span>
          </p>

          <p className="text-lg">
            {minutes}
            <span className="ml-0.5 text-unselected text-sm">m</span>
          </p>
        </div>

        <form className="flex flex-row gap-2" onSubmit={submit}>
          <input
            type="number"
            step="0.01"
            name="time"
            id="time"
            className="bg-main-100 border-2 outline-none rounded-md border-main-200 border-solid w-[90%] px-2 text-sm"
            placeholder="Time"
          />

          <button
            type="submit"
            className="rounded-md text-black font-extrabold h-7.5 text-sm bg-[#8830e6] aspect-square"
          >
            +
          </button>
        </form>
      </div>
    </div>
  );
}

export default SleepHoursWidget;
