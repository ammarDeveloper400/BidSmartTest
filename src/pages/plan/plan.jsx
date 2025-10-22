import React from "react";
import { useNavigate } from "react-router";
import Button from "../../components/UI/button/Button";

const Pricing = () => {
  const navigate = useNavigate();

  const plans = [
    {
      name: "Free",
      price: "$0 for 7 Days",
      subText: "(CC required)",
      projects: "1",
      active: " Active Project",
      features: [
        "Full Pro features",
        "Unlimited Uploads for that project",
        "Watermarked - for review & internal use",
      ],
      buttonText: "Start Free Trial",
    },
    {
      name: "Pro",
      price: "$449 / month",
      projects: "3",
      active: " Active Project",
      proSubText: "(Unlimited Estimates per Project)",
      features: [
        "Unlimited Uploads for that project",
        "Branded reports",
        "Priority support",
      ],
      buttonText: "Choose Pro",
      highlight: true,
    },
    {
      name: "Elite",
      price: "Custom pricing",
      projects: "10 ",
      active: " Active Project",
      features: [
        "Everything in Elite",
        "SSO/API",
        "Dedicated account rep",
        "Invoice billing",
      ],
      buttonText: "Choose Elite",
    },
  ];

  const renderCard = (plan, idx) => (
    <div
      key={idx}
      className={[
        "flex flex-col rounded-2xl p-5 sm:p-6 md:p-7",
        "h-full w-full",
        "border border-[#1E2A38] dark:bg-[#0B1623] text-white",
        "transition-all duration-300",
        plan.highlight
          ? "relative shadow-lg ring-1 ring-[#5CA9FF]/60"
          : "hover:shadow-md hover:border-[#284159]"
      ].join(" ")}
    >
      {/* Highlight label */}
      {plan.highlight && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#5CA9FF] text-black text-[10px] sm:text-xs font-bold px-2.5 py-1 rounded-full shadow">
          MOST POPULAR
        </div>
      )}

      <div className="flex flex-col gap-4 md:gap-5">
        <h3 className="text-black dark:text-white text-xl sm:text-2xl md:text-3xl font-extrabold">
          {plan.name}
        </h3>

        <div>
          <p className="text-base sm:text-lg md:text-xl font-semibold text-[#5CA9FF]">
            {plan.price}
          </p>
          {plan.subText && (
            <p className="mt-0.5 text-[11px] sm:text-xs text-gray-400">{plan.subText}</p>
          )}
        </div>

        <div className="text-center">
          <p className="text-black dark:text-white mt-1 text-[36px] sm:text-[42px] md:text-[48px] leading-none font-bold">
            {plan.projects}
          </p>
          <p className="text-black dark:text-white text-base sm:text-lg md:text-xl font-bold">
            {plan.active}
          </p>
          {plan.proSubText && (
            <p className="mt-1 text-[11px] sm:text-xs text-gray-400">{plan.proSubText}</p>
          )}
        </div>

        <ul className="space-y-2 text-sm sm:text-[15px] text-gray-300 mt-2">
          {plan.features.map((f, i) => (
            <li key={i} className="text-gray-500 dark:text-white flex items-start gap-2">
              <span aria-hidden className="mt-0.5 text-[#5CA9FF]">✔</span>
              <span>{f}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Button pinned to bottom */}
      <Button
        variant="secondary"
        className="w-full mt-6 md:mt-8 bg-[#5CA9FF] text-black font-semibold rounded-md"
        onClick={() => navigate("/chat")}
      >
        {plan.buttonText}
      </Button>
    </div>
  );

  return (
    <section className="w-full mt-220 md:mt-180 lg:mt-0">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-center dark:text-white mb-6 sm:mb-10">
          You're almost done — pick a plan to keep estimating
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {plans.map((plan, idx) => (
            <div key={idx} className="w-full">
              {renderCard(plan, idx)}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
