import React, { useState, useRef, useEffect } from "react";
import ConstructIQLogo from "../logo";
import { GiHamburgerMenu } from "react-icons/gi";
import { MdOutlineLightMode, MdOutlineDarkMode } from "react-icons/md";
import { RiDeleteBinLine } from "react-icons/ri";
import { FaRegUser } from "react-icons/fa";
import { MdOutlineUpdate } from "react-icons/md";
import { FiLogOut } from "react-icons/fi";
import { IoIosArrowForward, IoIosArrowBack } from "react-icons/io";
import SideBar from "./SideBar";
import { useDispatch } from "react-redux";
import { clearChats } from "../../store/chatSlice";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const [open, setOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const dropdownRef = useRef(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // detect small screen
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) setSidebarOpen(false);
      else setSidebarOpen(true);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // dark mode load
  useEffect(() => {
    const isDark = localStorage.getItem("darkMode") === "true";
    setDarkMode(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    if (newMode) {
      localStorage.setItem("darkMode", "true");
      document.documentElement.classList.add("dark");
    } else {
      localStorage.removeItem("darkMode");
      document.documentElement.classList.remove("dark");
    }
  };

  // close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    dispatch(clearChats());
    localStorage.removeItem("UserAuthData");
    localStorage.removeItem("userID");
    localStorage.removeItem("sessionId");
    navigate("/signin");
  };
  return (
    <>
      {/* Sidebar */}
      <SideBar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Header */}
      <div className="border-b border-[#797979] px-6 py-4 fixed top-0 right-0 z-40 flex items-center justify-between w-full lg:w-[calc(100%-280px)] bg-[var(--background)] lg:ml-[280px]">
        <div className="flex items-center gap-4">
          {/* Toggle Sidebar Button */}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="border border-[#797979] p-1 rounded-md cursor-pointer lg:hidden"
          >
            {sidebarOpen ? (
              <IoIosArrowBack size={18} className="dark:text-[#797979]" />
            ) : (
              <IoIosArrowForward size={18} className="dark:text-[#797979]" />
            )}
          </button>

          <ConstructIQLogo className="w-[120px]" />
        </div>

        <div className="relative" ref={dropdownRef}>
          <div
            className="border border-[#797979] p-1 rounded-md cursor-pointer"
            onClick={() => setOpen(!open)}
          >
            <GiHamburgerMenu size={18} className="dark:text-[#797979]" />
          </div>

          {open && (
            <div className="absolute right-0 mt-2 w-60 rounded-lg shadow-lg bg-[#F3F4F6] dark:bg-[#1B2430] px-4">
              <ul className="py-2 text-sm dark:text-gray-200">
                <li
                  className="flex items-center gap-2 px-4 py-3 rounded-lg dark:hover:bg-gray-700 hover:bg-gray-200 cursor-pointer"
                  onClick={toggleDarkMode}
                >
                  {darkMode ? (
                    <>
                      <MdOutlineLightMode /> Light mode
                    </>
                  ) : (
                    <>
                      <MdOutlineDarkMode /> Dark mode
                    </>
                  )}
                </li>
                {/* <li className="flex items-center gap-2 px-4 py-3 rounded-lg dark:hover:bg-gray-700 hover:bg-gray-200 cursor-pointer">
                  <RiDeleteBinLine /> Clear conversations
                </li> */}
                <li className="flex items-center gap-2 px-4 py-3 rounded-lg dark:hover:bg-gray-700 hover:bg-gray-200 cursor-pointer">
                  <FaRegUser /> My account
                </li>
                <li className="flex items-center gap-2 px-4 py-3 rounded-lg dark:hover:bg-gray-700 hover:bg-gray-200 cursor-pointer">
                  <MdOutlineUpdate /> Updates & FAQ
                </li>
                <li
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-4 py-3 rounded-lg dark:hover:bg-gray-700 hover:bg-gray-200 cursor-pointer"
                >
                  <FiLogOut /> Log out
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Header;
