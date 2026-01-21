import { RainDropIcon } from "hugeicons-react";
import { useEffect, useState } from "react";
import { getPropertyOfDate, setPropertyOfDate } from "../databases/userData";

export default function WaterIntakeWidget() {
  const [litersConsumed, setLitersConsumed] = useState(0);

  useEffect(() => {
    async function fetchData() {
      const waterIntake = await getPropertyOfDate("waterIntake");
      setLitersConsumed(waterIntake);
    }
    fetchData();
  }, []);

  function submit(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const liters = Number(formData.get("liters"));

    if (liters <= 0) return;

    setLitersConsumed((prev) => {
      const newTotal = prev + liters;
      setPropertyOfDate("waterIntake", newTotal);
      return newTotal;
    });

    event.target.reset();
  }

  return (
    <div className="bg-main-100 flex-1 h-full rounded-xl p-3 border">
      <div className="flex flex-col justify-between gap-2 flex-1">
        <div className="flex items-center gap-2">
          <div className="min-w-8 min-h-8 rounded-full flex items-center justify-center bg-[#104e64] text-[#00d3f2]">
            <RainDropIcon size={20} />
          </div>
          <p className="font-bold">Water Intake</p>
        </div>

        <p className="text-lg">
          {litersConsumed}
          <span className="ml-1.5 text-unselected text-sm">/ 13.5 Liters</span>
        </p>

        <form className="flex flex-row gap-2" onSubmit={submit}>
          <input
            type="number"
            step="0.01"
            name="liters"
            id="liters"
            className="bg-main-100 border-2 outline-none rounded-md border-main-200 border-solid w-[90%] px-2 text-sm"
            placeholder="Liters"
          />
          <button
            type="submit"
            className="rounded-md text-black font-extrabold h-7.5 text-sm bg-[#00c9e8] aspect-square"
          >
            +
          </button>
        </form>
      </div>
    </div>
  );
}
