import React from "react";

function layout({ children }) {
  return <div className="h-full w-full overflow-scroll">{children}</div>;
}

export default layout;
