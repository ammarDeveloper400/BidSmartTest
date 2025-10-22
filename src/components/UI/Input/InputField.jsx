const Input = ({
  type = "text",
  id,
  name,
  placeholder,
  value,
  onChange,
  className = "",
  min,
  max,
  step,
  disabled = false,
  success = false,
  error = false,
  hint,
  startIcon,
  endIcon,
}) => {
  let borderColor = "border-black dark:border-white";
  if (error) borderColor = "border-red-500 dark:border-red-400";
  else if (success) borderColor = "border-green-500 dark:border-green-400";

  return (
    <div className="w-full">
      {/* Input Wrapper */}
      <div
        className={`flex items-center w-full rounded-sm border ${borderColor} bg-transparent 
        focus-within:ring-0 focus-within:border-blue-500 disabled:opacity-50 ${className}`}
      >
        {/* Start Icon */}
        {startIcon && (
          <span className="pl-3 text-gray-500 dark:text-gray-300 flex items-center">
            {startIcon}
          </span>
        )}

        {/* Input */}
        <input
          type={type}
          id={id}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          min={min}
          max={max}
          step={step}
          disabled={disabled}
          className={`flex-1 h-11 md:h-13 px-4 py-2.5 text-md bg-transparent text-black dark:text-white 
            placeholder:text-black dark:placeholder:text-[#BCBCBC] disabled:opacity-50 focus:outline-none`}
        />

        {/* End Icon */}
        {endIcon && (
          <span className="pr-3 text-gray-500 dark:text-gray-300 flex items-center cursor-pointer">
            {endIcon}
          </span>
        )}
      </div>

      {/* Hint */}
      {hint && (
        <p
          className={`mt-1.5 text-xs ${
            error
              ? "text-red-500"
              : success
              ? "text-green-500"
              : "text-gray-500"
          }`}
        >
          {hint}
        </p>
      )}
    </div>
  );
};

export default Input;
