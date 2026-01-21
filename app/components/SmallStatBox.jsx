import React from "react";

function SmallStatBox({ title, Icon, color, bg, btnColor, btnText, children }) {
  return (
    <div className="bg-main-100 flex-1 h-full rounded-xl p-3 border">
      <div className="flex flex-col justify-between gap-2 flex-1">
        <div className="flex items-center gap-2">
          <div
            style={{ backgroundColor: bg, color: color }}
            className="min-w-8 min-h-8 rounded-full flex items-center justify-center"
          >
            <Icon size={20} />
          </div>
          <p className="font-bold">{title}</p>
        </div>

        {children}

        {btnText && (
          <button
            style={{ backgroundColor: btnColor }}
            className="rounded-md text-black font-extrabold h-7.5 text-sm"
          >
            {btnText}
          </button>
        )}
      </div>
    </div>
  );
}

export default SmallStatBox;
