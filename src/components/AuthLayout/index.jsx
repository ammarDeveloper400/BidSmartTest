import React from "react";
import ConstructIQLogo from "../logo";

export default function AuthLayout({ children }) {
  return (
    <div className="grid grid-rows-[auto,1fr] w-full text-white">
      {/* Header (sticky) */}
      <div className="sticky top-0 z-50 bg-[#1f1f1f]/90 backdrop-blur supports-[backdrop-filter]:bg-[#1f1f1f]/70">
        <div className="mx-auto w-full px-4 sm:px-6 lg:px-8 py-2 sm:py-4">
          <ConstructIQLogo className="w-[140px] sm:w-[150px] md:w-[217px]" />
        </div>
      </div>

      {/* Content */}
      <main
        className={[
          "mx-auto h-[calc(100vh-100px)] w-full ",
          "px-4 sm:px-6 lg:px-8",
          "py-4 ",
          "flex items-center justify-center",
        ].join(" ")}
      >
        {/* Inner container: keeps auth card nicely sized on all screens */}
        <div>{children}</div>
      </main>
    </div>
  );
}
