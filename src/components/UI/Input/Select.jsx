import { useState } from "react";

const Select = ({
  options,
  placeholder = "Select an option",
  onChange,
  className = "",
  defaultValue = "",
}) => {
  const [selectedValue, setSelectedValue] = useState(defaultValue);

  const handleChange = (e) => {
    const value = e.target.value;
    setSelectedValue(value);
    onChange(value);
  };

  return (
    <select
      className={`h-13 w-full appearance-none rounded-sm border border-black bg-transparent px-4 py-2.5 pr-11 text-sm placeholder-[#BCBCBC] dark:border-white  dark:text-white/90 dark:placeholder-[#BCBCBC] ${
        selectedValue ? "text-gray-800 dark:text-white/90" : "text-[#BCBCBC]"
      } ${className}`}
      value={selectedValue}
      onChange={handleChange}
    >
      <option
        value=""
        disabled
        className="text-[#BCBCBC] dark:text-[#BCBCBC] dark:bg-[#1F1F1F]"
      >
        {placeholder}
      </option>
      {options.map((option) => (
        <option
          key={option.value}
          value={option.value}
          className="text-gray-700 dark:bg-[#1F1F1F] dark:text-white hover:bg-[#255285]"
        >
          {option.label}
        </option>
      ))}
    </select>
  );
};

export default Select;
