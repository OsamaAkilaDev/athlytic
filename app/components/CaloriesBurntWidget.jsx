import React, { useEffect, useState } from "react";
import { getLast7DaysDates, getWeekdayLabels } from "../utils/dateFormatting";
import { getPropertyOfDate } from "../databases/userData";
import BigStatBox from "./BigStatBox";
import { FireIcon } from "hugeicons-react";

function CaloriesBurntWidget() {
  const [calories7Days, setCalories7Days] = useState([]);
  const [labels, setLabels] = useState([]);

  useEffect(() => {
    async function loadSteps() {
      const dates = getLast7DaysDates();

      const steps = await Promise.all(
        dates.map((d) => getPropertyOfDate("calories", d))
      );
      setCalories7Days(steps);
      setLabels(getWeekdayLabels(dates));
    }

    loadSteps();
  }, []);

  return (
    <BigStatBox
      color="#fb923c"
      bg="#7c2d12"
      Icon={FireIcon}
      title="Calories"
      value={calories7Days[calories7Days.length - 1]}
      goalValue={1000}
      unit="kcal"
      dataValues={calories7Days}
      isCompared={true}
      oldValue={calories7Days[calories7Days.length - 2]}
      labels={labels}
    />
  );
}

export default CaloriesBurntWidget;
