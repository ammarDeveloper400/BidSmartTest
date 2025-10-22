import { useNavigate } from "react-router";
import ConstructIQLogo from "../../components/logo";
import { FiUpload } from "react-icons/fi";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa6";
import { BsTwitterX } from "react-icons/bs";
import Button from "../../components/UI/button/Button";
import PageMeta from "../../components/pageMetaData/PageMeta";

// import { toast } from "react-toastify";
// import { SESSION } from "../../constant";
// import httpRequest from "../../axios";
// import { useState } from "react";

const OnBoarding = () => {
  const navigate = useNavigate();

  return (
    <>
      <PageMeta title="ConstructIQ |  OnBoarding" description="ConstructIQ" />

      <div className="py-8 px-4 md:px-0 pt-8 flex text-center flex-col justify-between items-center w-full mx-auto h-screen bg-[url('/Pattern.svg')] bg-center bg-cover">
        {/* ------------ Header --------------  */}
        <div className="flex gap-8">
          <p className="text-[14px] dark:text-white cursor-pointer">About</p>
          <p className="text-[14px] dark:text-white cursor-pointer">Contact</p>
        </div>
        {/* ---------------- center content ----------------   */}
        <div className="flex flex-col pt-8 items-center justify-center">
          <div className="w-[180px] h-auto md:w-[390px] md:h-[76px]">
            <ConstructIQLogo className="w-full" />
          </div>
          <div>
            <p className=" text-[14px] md:text-[18px] mt-8 font-semibold text-black dark:text-white">
              Smarter, faster estimates — built for your next project.
            </p>
            <p className=" text-[12px] md:text-[18px] mt-4 dark:text-white opacity-50 ">
              Built by former GC estimators — proven in <br />
              live bids with 80%+ time savings.
            </p>
            <div className="mt-4 flex justify-center">
              <Button
                // disabled={loading}
                // startIcon={<FiUpload color="#fff" size={20} />}
                onClick={() => navigate("/signin")}
                className="px-[38px] py-[12px] text-[16px]"
                variant="secondary"
              >
                Lets Get Started
              </Button>
            </div>
          </div>
        </div>
        {/* ------------------ Footer ---------------- */}
        <div className="flex flex-col items-center justify-center gap-2">
          <p className="text-[14px] dark:text-white opacity-50">
            Beta Version v0.8 <br />
            Got feedback? We're listening: info@xxx.com.{" "}
          </p>
          <div className="flex gap-4  dark:text-white">
            <FaInstagram />
            <FaLinkedinIn />
            <BsTwitterX />
          </div>
          <div className="flex gap-4 ">
            <p className="text-[14px] dark:text-white cursor-pointer opacity-50">
              Privacy Policy
            </p>
            <p className="text-[14px] dark:text-white cursor-pointer opacity-50">
              Terms of Service
            </p>
          </div>
          <p className="text-[14px] dark:text-white opacity-50">
            © 2025 ConstructIQ. All rights reserved.
          </p>
        </div>
      </div>
    </>
  );
};

export default OnBoarding;
