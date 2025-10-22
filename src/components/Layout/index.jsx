import React from "react";
import SideBar from "./SideBar";
import Header from "./Header";

const AppLayout = ({ children }) => {
  return (
    <div>
      <div>
        <SideBar />
      </div>
      <div className="lg:ml-[280px]  relative">
        <Header />
        <div className="mt-20 sm:px-6 px-3">{children}</div>
      </div>
    </div>
  );
};

export default AppLayout;
