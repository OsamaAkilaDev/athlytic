"use client";
import { useEffect, useState } from "react";
import { getLast7DaysDates, getWeekdayLabels } from "../utils/dateFormatting";
import { getPropertyOfDate } from "../databases/userData";
import BigStatBox from "./BigStatBox";
import { RunningShoesIcon } from "hugeicons-react";

export default function StepCountWidget({ stepsCount }) {
  const [steps7Days, setSteps7Days] = useState([]);
  const [labels, setLabels] = useState([]);

  useEffect(() => {
    async function loadSteps() {
      const dates = getLast7DaysDates();

      const steps = await Promise.all(
        dates.map((d) => getPropertyOfDate("steps", d))
      );
      setSteps7Days(steps);
      setLabels(getWeekdayLabels(dates));
    }

    loadSteps();
  }, []);

  return (
    <BigStatBox
      color="#22C55E"
      bg="#14532D"
      Icon={RunningShoesIcon}
      title="Steps"
      value={stepsCount}
      goalValue={10000}
      unit="steps"
      dataValues={steps7Days}
      isCompared={false}
      oldValue={undefined}
      labels={labels}
    />
  );
}
