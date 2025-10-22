import React from "react";
import { FaCheckSquare, FaRegFile } from "react-icons/fa";
import Accordion from "./Accordion";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import { FiAlertTriangle } from "react-icons/fi";
import { BsCheckSquare } from "react-icons/bs";

const InitialParsedData = () => {
  const basicInfo = [
    {
      id: 1,
      icon: "🔑",
      title: "Project ID",
      value: "#132516",
    },
    {
      id: 2,
      icon: "🗓️",
      title: "Date & Time",
      value: "8/22/2025 - 08:00 AM",
    },
    {
      id: 3,
      icon: "📂",
      title: "Project type",
      value: "Residential and Commercial",
    },
    {
      id: 4,
      icon: "⏱️",
      title: "Timeline",
      value: "6 weeks",
    },
  ];

  return (
    <div>
      {/* Header */}
      <div className="bg-[#0B0E13] flex gap-2 items-center px-4 py-3 rounded-t-lg">
        <img src="/icons/building-2.svg" alt="logo" />
        <p className="text-[20px] dark:text-white font-bold">BuildCons</p>
      </div>

      <div className="bg-[#1B2430] rounded-b-lg border border-[#0B0E13] ">
        {/* Info cards */}
        <div className="border-b border-[#0B0E13]">
          <div className="grid grid-cols-2 sm:grid-cols-4  gap-4 p-4 ">
            {basicInfo.map((item) => (
              <div
                key={item.id}
                className="bg-[#0B0E13] rounded-lg p-[16px] shadow-[3px_5px_10px_0_rgba(0,0,0,0.20)] w-full"
              >
                {/* Header row */}
                <div className="flex items-center justify-center gap-1  border-b border-[#364153] pb-3">
                  <p className="text-[14px] dark:text-white">{item.icon}</p>
                  <p className="text-[14px] dark:text-white">{item.title}</p>
                </div>

                {/* Value row */}
                <div className="pt-3 h-[60px] flex justify-center items-center">
                  <p className="text-[16px] text-center font-semibold dark:text-white">
                    {item.value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* {file name} */}
        <div className="border-b border-[#0B0E13]">
          <div className="p-4">
            <div className="flex justify-between items-center">
              <div className="flex gap-2 items-center">
                <FaRegFile size={24} className="dark:text-white" />
                <p className="dark:text-white font-bold text-[18px]">
                  File Name
                </p>
              </div>
              <p className="dark:text-white font-normal text-[16px]">
                #investment1, #construction
              </p>
            </div>
          </div>
        </div>
        {/* {project overview} */}
        <div className="border-b border-[#0B0E13]">
          <div className="p-4">
            <Accordion title="📋 Project Overview" defaultOpen>
              {/* your existing two-column layout goes here */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                <div className="rounded-lg bg-[#0B0E13] border border-white/10 p-4">
                  <p className="text-[12px] uppercase tracking-wide text-white/60 mb-3">
                    Property Details
                  </p>
                  <div className="space-y-3">
                    <div>
                      <div className="text-white/70 text-[12px]">Address</div>
                      <div className="text-white font-semibold">
                        3224 Amherst Ave, University Park, TX
                      </div>
                    </div>
                    <hr className="border-white/10" />
                    <div>
                      <div className="text-white/70 text-[12px]">Lot</div>
                      <div className="text-white font-semibold">
                        Lot 17 Block F
                      </div>
                    </div>
                    <hr className="border-white/10" />
                    <div>
                      <div className="text-white/70 text-[12px]">Zone</div>
                      <div className="text-white font-semibold">SF-4</div>
                    </div>
                  </div>
                </div>

                <div className="rounded-lg bg-[#0B0E13] border border-white/10 p-4">
                  <p className="text-[12px] uppercase tracking-wide text-white/60 mb-3">
                    Project Information
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <span>📅</span>
                      <div>
                        <div className="text-white/70 text-[12px]">
                          Issue Date
                        </div>
                        <div className="text-white font-semibold">1/7/2024</div>
                      </div>
                    </div>
                    <hr className="border-white/10" />
                    <div>
                      <div className="text-white/70 text-[12px]">Clients</div>
                      <div className="flex flex-wrap gap-2 mt-1">
                        <span className="px-2 py-0.5 text-[12px] rounded-md bg-white/10">
                          Novell Texas LLC.
                        </span>
                        <span className="px-2 py-0.5 text-[12px] rounded-md bg-white/10">
                          Gilbert Homes
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Accordion>
          </div>
        </div>
        {/* {key project details} */}
        <div className="border-b border-[#0B0E13]">
          <div className="p-4">
            <Accordion
              title="🔍 Key Project Details (from Page 1):"
            >
              {/* your existing two-column layout goes here */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
                <div className="rounded-lg bg-[#0B0E13] py-8 text-center ">
                  <p className="text-[32px] font-bold dark:text-white">
                    5,419.9
                  </p>
                  <p className="text-[14px] dark:text-white opacity-50 pt-2">
                    sq ft
                  </p>
                  <p className="text-[12px] dark:text-white pt-4">
                    Total Conditioned Space
                  </p>
                </div>

                <div className="rounded-lg bg-[#0B0E13] py-8 text-center ">
                  <p className="text-[32px] font-bold dark:text-white">
                    5,419.9
                  </p>
                  <p className="text-[14px] dark:text-white opacity-50 pt-2">
                    sq ft
                  </p>
                  <p className="text-[12px] dark:text-white pt-4">
                    Total Conditioned Space
                  </p>
                </div>
                <div className="rounded-lg bg-[#0B0E13] py-8 text-center ">
                  <p className="text-[32px] font-bold dark:text-white">
                    5,419.9
                  </p>
                  <p className="text-[14px] dark:text-white opacity-50 pt-2">
                    sq ft
                  </p>
                  <p className="text-[12px] dark:text-white pt-4">
                    Total Conditioned Space
                  </p>
                </div>
              </div>
            </Accordion>
          </div>
        </div>
        {/* {square footage analysis} */}
        <div className="border-b border-[#0B0E13]">
          <div className="p-4">
            <Accordion title="🏠 Square Footage Analysis">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                {/* Conditioned Spaces */}
                <div className="rounded-lg bg-[#0B0E13] p-4">
                  <p className="text-[12px] font-semibold dark:text-white border-b border-[#2F3236] pb-[7px]">
                    Conditioned Spaces
                  </p>
                  <div className="mt-3 space-y-3">
                    <div className="flex items-center justify-between text-[14px] dark:text-white">
                      <span className="text-[12px] opacity-50">
                        First Floor
                      </span>
                      <span className="font-semibold text-[12px]">
                        2205 sq ft
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[14px] dark:text-white">
                      <span className="text-[12px] opacity-50">
                        Second Floor
                      </span>
                      <span className="font-semibold text-[12px]">
                        2503 sq ft
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[14px] dark:text-white">
                      <span className="text-[12px] opacity-50">
                        Third Floor
                      </span>
                      <span className="font-semibold text-[12px]">
                        511.3 sq ft
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[14px] dark:text-white">
                      <span className="text-[12px] opacity-50">Loggia</span>
                      <span className="font-semibold text-[12px]">
                        200.6 sq ft
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[14px] dark:text-white">
                      <span className="text-[12px] opacity-50">
                        Total Under_roof
                      </span>
                      <span className="font-semibold text-[12px]">
                        5419.9 sq ft
                      </span>
                    </div>
                  </div>
                </div>

                {/* Non-Conditioned Spaces */}
                <div className="rounded-lg bg-[#0B0E13] p-4">
                  <p className="text-[12px] font-semibold  dark:text-white border-b border-[#2F3236] pb-[7px]">
                    Non-Conditioned Spaces
                  </p>
                  <div className="mt-3 space-y-3 ">
                    <div className="flex items-center justify-between text-[14px] dark:text-white">
                      <span className="text-[12px] opacity-50">Mechanical</span>
                      <span className="font-semibold text-[12px]">
                        489.8 sq ft
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[14px] dark:text-white">
                      <span className="text-[12px] opacity-50">
                        Covered Porches
                      </span>
                      <span className="font-semibold text-[12px]">
                        185.2 sq ft
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[14px] dark:text-white">
                      <span className="text-[12px] opacity-50">Garages</span>
                      <span className="font-semibold text-[12px]">
                        466.9 sq ft
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Accordion>
          </div>
        </div>
        {/* {development specifications} */}
        <div className="border-b border-[#0B0E13]">
          <div className="p-4">
            <Accordion title="📊 Development Specifications">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                {/* Conditioned Spaces */}
                <div className="rounded-lg bg-[#0B0E13] p-4">
                  <p className="text-[12px] font-semibold dark:text-white border-b border-[#2F3236] pb-[7px]">
                    Lot Coverage
                  </p>
                  <div className="mt-3 space-y-3">
                    <div className="rounded-lg bg-[#1A1E24] p-3">
                      <p className="text-[12px] dark:text-white opacity-50">
                        Total Coverage
                      </p>

                      <p className="text-white font-semibold text-[14px]">
                        3057.7 sq ft
                      </p>
                      <p className="text-[12px] text-blue-400">43.9% of lot</p>
                    </div>
                    <div className="rounded-lg bg-[#1A1E24] p-3">
                      <p className="text-[12px] dark:text-white opacity-50">
                        Rear Coverage
                      </p>

                      <p className="text-white font-semibold text-[14px]">
                        1743.2 sq ft
                      </p>
                      <p className="text-[12px] text-blue-400">43.9% of lot</p>
                    </div>
                  </div>
                </div>
                <div className="rounded-lg bg-[#0B0E13] p-4">
                  <p className="text-[12px] font-semibold dark:text-white border-b border-[#2F3236] pb-[7px]">
                    Setback Requirements
                  </p>
                  <div className="mt-3 space-y-3 text-[14px] dark:text-white ">
                    <div className="flex justify-between border-b border-[#2F3236] pb-[7px]">
                      <span className="text-[12px] dark:text-white/50">
                        Front
                      </span>
                      <span className="font-semibold text-[12px]">36'-7"</span>
                    </div>
                    <div className="flex justify-between border-b border-[#2F3236] pb-[7px]">
                      <span className="text-[12px] dark:text-white/50">
                        Rear
                      </span>
                      <span className="font-semibold text-[12px]">12'-6"</span>
                    </div>
                    <div className="flex justify-between border-b border-[#2F3236] pb-[7px]">
                      <span className="text-[12px] dark:text-white/50">
                        Side
                      </span>
                      <span className="font-semibold text-[12px]">
                        Min 10% of width one side <br />
                        total of both sides 24%
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[12px] dark:text-white/50">
                        Max height
                      </span>
                      <p className="text-blue-400 font-medium underline hover:text-blue-300 text-[12px]">
                        2 1/2 Stories max
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Accordion>
          </div>
        </div>
        {/* {compliance & codes} */}
        <div className="border-b border-[#0B0E13]">
          <div className="p-4">
            <Accordion title="🛡 Compliance & Codes">
              <p className="text-[13px] font-semibold dark:text-white my-3">
                General Notes:
              </p>
              <div className="rounded-lg bg-[#0B0E13] ">
                <div className="">
                  <div className="flex items-center gap-3 border-b border-[#2F3236] px-4 py-4">
                    <FaArrowUpRightFromSquare
                      size={22}
                      className="text-green-500"
                    />
                    <p className="text-sm text-white leading-snug">
                      All construction to comply with applicable building codes,
                      deed restrictions, and related regulations.
                    </p>
                  </div>
                  <div className="flex items-center gap-3 border-b border-[#2F3236] px-4 py-4 ">
                    <FaArrowUpRightFromSquare
                      size={22}
                      className="text-green-500"
                    />
                    <p className="text-sm text-white leading-snug">
                      Bring all errors, omissions, and discrepancies to the
                      attention of the architect.
                    </p>
                  </div>
                  <div className="flex items-center gap-3 px-4 py-4 ">
                    <FaArrowUpRightFromSquare
                      size={22}
                      className="text-green-500"
                    />
                    <p className="text-sm text-white leading-snug">
                      Notify the architect in the event of inconsistencies
                      between actual field conditions and the construction
                      documents.
                    </p>
                  </div>
                </div>
              </div>

              {/* Window Requirements */}
              <p className="text-[13px] font-semibold dark:text-white my-3">
                Window Requirements
              </p>
              <div className="rounded-lg bg-[#0B0E13]">
                <div className="space-y-3">
                  <div className="flex items-center gap-3 border-b border-[#2F3236] px-4 py-4 ">
                    <FaArrowUpRightFromSquare
                      size={22}
                      className="text-blue-400"
                    />
                    <p className="text-sm text-white leading-snug">
                      Provide tempered glass where required by applicable
                      building codes.
                    </p>
                  </div>
                  <div className="flex items-center gap-3 border-b border-[#2F3236] px-4 pb-4 ">
                    <FaArrowUpRightFromSquare
                      size={22}
                      className="text-blue-400"
                    />
                    <p className="text-sm text-white leading-snug">
                      Verify that bedroom windows meet applicable egress codes.
                    </p>
                  </div>
                </div>
              </div>
            </Accordion>
          </div>
        </div>
        {/* Risk Management & Recommendations */}
        <div className="border-b border-[#0B0E13]">
          <div className="p-4">
            <Accordion title="⚠️ Risk Management & Recommendations">
              <p className="text-[13px] font-semibold dark:text-[#FFA24D] my-3">
                Potential Issues
              </p>
              <div className="rounded-lg bg-[#FFA24D26] border-2 border-[#5A5552]">
                <div className="">
                  <div className="flex items-center gap-3 border-b border-[#5A5552] px-4 py-4">
                    <FiAlertTriangle size={22} className="text-[#FFA24D]" />
                    <p className="text-sm text-white leading-snug">
                      Errors, omissions, and discrepancies need to be reported
                      to the architect.
                    </p>
                  </div>
                  <div className="flex items-center gap-3 border-b border-[#5A5552] px-4 py-4 ">
                    <FiAlertTriangle size={22} className="text-[#FFA24D]" />
                    <p className="text-sm text-white leading-snug">
                      Bring all errors, omissions, and discrepancies to the
                      attention of the architect.
                    </p>
                  </div>
                </div>
              </div>

              {/* Window Requirements */}
              <p className="text-[13px] font-semibold dark:text-[#1FBE42] my-3">
                Next Steps
              </p>
              <div className="rounded-lg bg-[#2a412f] border-2 border-[#3E5951]">
                <div className="space-y-3">
                  <div className="flex items-center gap-3 border-b border-[#3E5951] px-4 py-4 ">
                    <BsCheckSquare size={22} className="text-[#1FBE42]" />
                    <p className="text-sm text-white leading-snug">
                      Provide tempered glass where required by applicable
                      building codes.
                    </p>
                  </div>
                  <div className="flex items-center gap-3 border-b border-[#2F3236] px-4 pb-4 ">
                    <BsCheckSquare size={22} className="text-[#1FBE42]" />
                    <p className="text-sm text-white leading-snug">
                      Verify that bedroom windows meet applicable egress codes.
                    </p>
                  </div>
                </div>
              </div>
            </Accordion>
          </div>
        </div>
        {/* Architecture Team */}
        <div className="border-b border-[#0B0E13]">
          <div className="p-4">
            <Accordion title="👷‍♂️️ Architecture Team">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                {/* Conditioned Spaces */}

                <div className="rounded-lg bg-[#0B0E13] border-2 border-[#2F3236] p-4">
                  <p className="text-[12px] font-semibold dark:text-white border-b border-[#2F3236] pb-[7px]">
                    Architect
                  </p>
                  <div className="mt-3 space-y-3 text-[14px] dark:text-white ">
                    <div className="border-b border-[#2F3236] pb-[7px]">
                      <p className="text-[12px] dark:text-[#5CA9FF]">
                        C.A. Nelson Architecture Group LLC
                      </p>
                    </div>
                    <div className="border-b border-[#2F3236] pb-[7px]">
                      <p className="text-[12px] dark:text-white">
                        📞 972.248.1905
                      </p>
                    </div>
                    <div>
                      <p className="text-[12px] dark:text-white">
                        ✉️ clay@canarchllc.com
                      </p>
                    </div>
                  </div>
                </div>
                <div className="rounded-lg bg-[#0B0E13] border-2 border-[#2F3236] p-4">
                  <p className="text-[12px] font-semibold dark:text-white border-b border-[#2F3236] pb-[7px]">
                    Office Address
                  </p>
                  <div className="mt-3 space-y-3 text-[14px] dark:text-white ">
                    <div>
                      <p className="text-[12px] dark:text-white">
                        5220 Spring Valley Rd. Suite 570, Dallas, Texas 75254
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Accordion>
          </div>
        </div>
        {/* Drawing Sheets */}
        <div className="border-b border-[#0B0E13]">
          <div className="p-4">
            <Accordion title="📝 Drawing Sheets">
              <div className="rounded-lg bg-[#0B0E13] border-2 border-[#2F3236] mt-4 p-4 space-y-2">
                {/* Row 1 */}
                <div className="flex items-center gap-3 rounded-md bg-[#1B2430] p-3">
                  <span className="px-3 py-1 text-[12px] font-semibold rounded-md bg-[#333e4b] text-white/80">
                    A1.1
                  </span>
                  <p className="text-sm text-white font-medium">
                    Site Plan, Gen Notes, Door. Win. Sch.
                  </p>
                </div>

                {/* Row 2 */}
                <div className="flex items-center gap-3 rounded-md bg-[#1B2430] p-3">
                  <span className="px-3 py-1 text-[12px] font-semibold rounded-md bg-[#333e4b] text-white/80">
                    A2.1
                  </span>
                  <p className="text-sm text-white font-medium">
                    First &amp; 2nd Floor Plan
                  </p>
                </div>

                {/* Row 3 */}
                <div className="flex items-center gap-3 rounded-md bg-[#1B2430] p-3">
                  <span className="px-3 py-1 text-[12px] font-semibold rounded-md bg-[#333e4b] text-white/80">
                    A2.2
                  </span>
                  <p className="text-sm text-white font-medium">
                    Third &amp; Roof Floor Plan &amp; Openings
                  </p>
                </div>

                {/* Row 4 */}
                <div className="flex items-center gap-3 rounded-md bg-[#1B2430] p-3">
                  <span className="px-3 py-1 text-[12px] font-semibold rounded-md bg-[#333e4b] text-white/80">
                    A4.1
                  </span>
                  <p className="text-sm text-white font-medium">Elevations</p>
                </div>

                {/* Row 5 */}
                <div className="flex items-center gap-3 rounded-md bg-[#1B2430] p-3">
                  <span className="px-3 py-1 text-[12px] font-semibold rounded-md bg-[#333e4b] text-white/80">
                    A4.2
                  </span>
                  <p className="text-sm text-white font-medium">Elevations</p>
                </div>

                {/* Row 6 */}
                <div className="flex items-center gap-3 rounded-md bg-[#1B2430] p-3">
                  <span className="px-3 py-1 text-[12px] font-semibold rounded-md bg-[#333e4b] text-white/80">
                    A4.3
                  </span>
                  <p className="text-sm text-white font-medium">
                    Building Sections
                  </p>
                </div>

                {/* Row 7 */}
                <div className="flex items-center gap-3 rounded-md bg-[#1B2430] p-3">
                  <span className="px-3 py-1 text-[12px] font-semibold rounded-md bg-[#333e4b] text-white/80">
                    A5.1
                  </span>
                  <p className="text-sm text-white font-medium">
                    Wall Section and Details
                  </p>
                </div>

                {/* Row 8 */}
                <div className="flex items-center gap-3 rounded-md bg-[#1B2430] p-3">
                  <span className="px-3 py-1 text-[12px] font-semibold rounded-md bg-[#333e4b] text-white/80">
                    A5.2
                  </span>
                  <p className="text-sm text-white font-medium">Details</p>
                </div>

                {/* Row 9 */}
                <div className="flex items-center gap-3 rounded-md bg-[#1B2430] p-3">
                  <span className="px-3 py-1 text-[12px] font-semibold rounded-md bg-[#333e4b] text-white/80">
                    RCP1.1
                  </span>
                  <p className="text-sm text-white font-medium">
                    First, 2nd &amp; 3rd Floor Reflected Clg./ Electrical Plan
                  </p>
                </div>
              </div>
            </Accordion>
          </div>
        </div>
        {/* Window Schedule */}
        <div className="border-b border-[#0B0E13]">
          <div className="p-4">
            <Accordion title="🪟 Window Schedule">
              <div className="rounded-lg bg-[#0B0E13] border-2 border-[#2F3236] mt-4 p-4 space-y-2">
                {/* Row 1 */}
                <div className="flex justify-between items-start rounded-md bg-[#1B2430] px-4 py-3">
                  <div className="w-full space-y-3">
                    <span className="px-3 py-0.5 text-[12px] font-semibold rounded-md bg-[#333e4b] text-blue-300 w-fit">
                      W101
                    </span>
                    <div>
                      <div className="flex items-center justify-between">
                        <p className="text-sm text-white font-medium">
                          DINING RM.
                        </p>
                        <span className="text-sm text-white font-semibold">
                          FIXED
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <p className="text-xs text-white/60">
                          Size: 8'-0"x9'-0"
                        </p>
                        <span className="text-xs text-white/60">
                          Head: 9'-1"
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex justify-between items-start rounded-md bg-[#1B2430] px-4 py-3">
                  <div className="w-full space-y-3">
                    <span className="px-3 py-0.5 text-[12px] font-semibold rounded-md bg-[#333e4b] text-blue-300 w-fit">
                      W101
                    </span>
                    <div>
                      <div className="flex items-center justify-between">
                        <p className="text-sm text-white font-medium">
                          DINING RM.
                        </p>
                        <span className="text-sm text-white font-semibold">
                          FIXED
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <p className="text-xs text-white/60">
                          Size: 8'-0"x9'-0"
                        </p>
                        <span className="text-xs text-white/60">
                          Head: 9'-1"
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Accordion>
          </div>
        </div>
        {/* Door Schedule */}
        <div className="p-4">
          <Accordion title="🚪 Door Schedule">
            <div className="rounded-lg bg-[#0B0E13] border-2 border-[#2F3236] mt-4 p-4 space-y-2">
              {/* Row 1 */}
              <div className="flex justify-between items-start rounded-md bg-[#1B2430] px-4 py-3">
                <div className="w-full space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-0.5 text-[12px] font-semibold rounded-md bg-[#333e4b] text-blue-300 w-fit">
                      W101
                    </span>
                    <p className="text-xs text-white/60">EXTERIOR</p>
                  </div>
                  <p className="text-sm text-white font-medium">
                    FRONT ENTRY DOOR
                  </p>
                  <p className="text-xs text-white/60">Size: 8'-0"x9'-0"</p>
                </div>
              </div>
              {/* Row 2 */}
              <div className="flex justify-between items-start rounded-md bg-[#1B2430] px-4 py-3">
                <div className="w-full space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-0.5 text-[12px] font-semibold rounded-md bg-[#333e4b] text-blue-300 w-fit">
                      W101
                    </span>
                    <p className="text-xs text-white/60">EXTERIOR</p>
                  </div>
                  <p className="text-sm text-white font-medium">
                    FRONT ENTRY DOOR
                  </p>
                  <p className="text-xs text-white/60">Size: 8'-0"x9'-0"</p>
                </div>
              </div>
            </div>
          </Accordion>
        </div>
      </div>
    </div>
  );
};

export default InitialParsedData;
