import React from "react";

const ChatLoading = () => {
  return (
    <div>
      <div className="flex items-center gap-2">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="25"
          height="24"
          viewBox="0 0 25 24"
          className="animate-spin"
          fill="none"
        >
          <path
            d="M12.5 2V6M16.7 7.8L19.6 4.9M18.5 12H22.5M16.7 16.2L19.6 19.1M12.5 18V22M5.4 19.1L8.3 16.2M2.5 12H6.5M5.4 4.9L8.3 7.8"
            stroke="#797979"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
        <div>
          <p className="text-[14px] dark:text-white">
            Processing answer… Please hold on.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ChatLoading;
