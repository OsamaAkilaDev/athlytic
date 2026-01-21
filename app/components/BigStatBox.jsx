import React from "react";
import { TradeDownIcon, TradeUpIcon } from "hugeicons-react";
import StepsChart from "../components/StepsChart";

function BigStatBox({
  color,
  bg,
  Icon,
  title,
  value,
  goalValue,
  unit,
  dataValues,
  isCompared,
  oldValue,
  labels,
}) {
  let percentChange = 0;
  let comparisonChange = "";

  if (isCompared) {
    percentChange = Math.min(
      100,
      oldValue === 0 ? 100 : Math.round(((value - oldValue) / oldValue) * 100)
    );

    comparisonChange = `${
      percentChange > 0 ? "+" : ""
    }${percentChange}% vs yst`;
  }

  let progressBarWidth = `${Math.min(
    100,
    (1 - (goalValue - value) / goalValue) * 100
  )}%`;

  return (
    <div className="bg-main-100 border rounded-xl p-4 flex flex-row flex-1 justify-between items-end gap-1.5">
      {/* Left content */}
      <div className="flex flex-col justify-between flex-1">
        <div className="flex items-center gap-2">
          <div
            style={{ color: color, backgroundColor: bg }}
            className={`w-8 h-8 rounded-full flex items-center justify-center`}
          >
            <Icon size={20} />
          </div>
          <p className="font-bold">{title}</p>
        </div>

        <div>
          <p className="mt-2 text-sm">
            {value?.toLocaleString()} {unit}
          </p>
          {isCompared ? (
            <div
              className={`flex items-center gap-1 ${
                percentChange >= 0 ? "text-green-500" : "text-red-500"
              }`}
            >
              {percentChange >= 0 ? (
                <TradeUpIcon size={20} />
              ) : (
                <TradeDownIcon size={20} />
              )}
              <p className="text-xs font-bold">{comparisonChange}</p>
            </div>
          ) : (
            <p className="text-xs text-unselected font-bold">
              / {goalValue.toLocaleString()}
            </p>
          )}

          <div className="w-full rounded-full h-1 mt-3 bg-main-200">
            <div
              style={{ width: progressBarWidth, backgroundColor: color }}
              className={`h-full rounded-full`}
            />
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="min-w-36 w-45 h-20 -mb-1">
        <StepsChart dataValues={dataValues} color={color} labels={labels} />
      </div>
    </div>
  );
}

export default BigStatBox;
