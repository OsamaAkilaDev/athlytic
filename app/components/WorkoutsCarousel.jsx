import Link from "next/link";
import React from "react";

function WorkoutsCarousel({ title, href, children }) {
  return (
    <>
      {title && (
        <div className="flex justify-between items-center">
          <p className="font-bold text-lg mt-4">{title}</p>
          <Link href={href} className="text-sm text-cyan-600 mt-5">
            See All
          </Link>
        </div>
      )}
      <div className="mt-2.5 overflow-scroll flex flex-row gap-2.5 ">
        {children}
      </div>
    </>
  );
}

export default WorkoutsCarousel;
