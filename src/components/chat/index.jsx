// const ChatComponent = ({ message }) => {
//   const isAI = message.sender === "AI";

//   return (
//     <div className="w-full max-w-3xl">
//       <div
//         className={`flex items-start gap-2.5 ${
//           isAI ? "justify-start" : "justify-end"
//         }`}
//       >
//         {isAI && (
//           <img className="w-8 h-8 rounded-full" src="/AI.svg" alt="AI" />
//         )}

//         <div
//           className={`flex flex-col gap-1  ${
//             message.fullView ? "max-w-[90%] w-full" : "md:max-w-[380px] max-w-[90%]"
//           }`}
//         >
//           {/* Sender name */}
//           <div
//             className={`flex items-center ${
//               isAI ? "justify-start" : "justify-end"
//             }`}
//           >
//             <span className="text-sm font-semibold text-gray-900 dark:text-white">
//               {message.sender === "AI" ? "AI" : "You"}
//             </span>
//           </div>

//           {/* Chat bubble */}
//           <div
//             className={`flex flex-col leading-1.5 p-4 rounded-xl break-words ${
//               isAI
//                 ? "bg-[#e1dfdf]  dark:bg-[#1B2430] text-gray-900 dark:text-white rounded-es-xl"
//                 : "dark:bg-[#3F4854] bg-[#c3defc] dark:text-white rounded-ee-xl"
//             }`}
//           >
//             {/* ✅ Render either text or custom component */}
//             {message.showContent === "manual" && message.component ? (
//               <div>{message.component}</div>
//             ) : (
//               <p className="text-sm font-normal" dangerouslySetInnerHTML={{ __html: message.text }}></p>
//             )}
//           </div>

//           {/* Time */}
//           <span
//             className={`text-xs font-normal text-gray-500 dark:text-gray-400 ${
//               isAI ? "text-left" : "text-right"
//             }`}
//           >
//             {message.time}
//           </span>
//         </div>

//         {!isAI && (
//           <img className="w-8 h-8 rounded-full" src="/AI.svg" alt="User" />
//         )}
//       </div>
//     </div>
//   );
// };

// export default ChatComponent;

// import sanitizeHtml from "sanitize-html";
// import { GoThumbsdown, GoThumbsup } from "react-icons/go";
// import { IoMdLink } from "react-icons/io";
// import { IoAlertCircleOutline } from "react-icons/io5";

// const ChatComponent = ({ message }) => {
//   const isAI = message.sender === "AI";

//   // Preprocess text: convert newlines + Markdown bold (**text**) → <b>text</b>
//   const raw = (message.text || "")
//     .replace(/\n/g, "<br/>")
//     .replace(/\*\*(.*?)\*\*/g, "<b>$1</b>");

//   // Sanitize after replacement
//   const cleanHtml = sanitizeHtml(raw, {
//     allowedTags: [
//       "b",
//       "i",
//       "em",
//       "strong",
//       "a",
//       "ul",
//       "ol",
//       "li",
//       "p",
//       "br",
//       "span",
//     ],
//     allowedAttributes: {
//       a: ["href", "target", "rel"],
//       span: ["class"],
//     },
//   });

//   return (
//     <div className="w-full max-w-3xl">
//       <div
//         className={`flex items-start gap-2.5 ${
//           isAI ? "justify-start" : "justify-end"
//         }`}
//       >
//         {isAI && (
//           <img className="w-8 h-8 rounded-full" src="/AI.svg" alt="AI" />
//         )}

//         <div
//           className={`flex flex-col gap-1 ${
//             message.fullView
//               ? "max-w-[90%] w-full"
//               : "md:max-w-[380px] max-w-[90%]"
//           }`}
//         >
//           {/* Sender name */}
//           <div
//             className={`flex items-center ${
//               isAI ? "justify-start" : "justify-end"
//             }`}
//           >
//             <span className="text-sm font-semibold text-gray-900 dark:text-white">
//               {isAI ? "AI" : "You"}
//             </span>
//           </div>

//           {/* Chat bubble */}
//           <div
//             className={`flex flex-col p-4 rounded-xl break-words ${
//               isAI
//                 ? "bg-[#FAFAFA] shadow-md dark:bg-[#1B2430] text-gray-900 dark:text-white rounded-es-xl"
//                 : "dark:bg-[#3F4854] bg-[#e8e9eb] shadow-md dark:text-white rounded-ee-xl"
//             }`}
//           >
//             {message.showContent !== "automatic" && message.component ? (
//               <div>{message.component}</div>
//             ) : (
//               <div
//                 className="text-sm font-normal"
//                 dangerouslySetInnerHTML={{ __html: cleanHtml }}
//               />
//             )}
//           </div>

//           {/* Time */}
//           <span
//             className={`text-xs mt-2 font-normal text-gray-500 dark:text-gray-400 ${
//               isAI ? "text-left" : "text-right"
//             }`}
//           >
//             {message.time}
//           </span>
//         </div>

//         {!isAI && (
//           <img className="w-8 h-8 rounded-full" src="/AI.svg" alt="User" />
//         )}
//       </div>
//       {message.sender === "AI" && message.showContent !== "automatic" && (
//         <div className="flex justify-center gap-2 md:gap-4 flex-wrap mt-2 mb-8 ">
//           <div className="dark:text-white hover:bg-[#5CA9FF] hover:scale-105transition-all duration-300 ease-in-out text-[14px] cursor-pointer border-2 border-[#5CA9FF] px-2 md:px-4 py-2 rounded-lg flex gap-2 items-center">
//             <IoAlertCircleOutline className="text-[18px]" />
//             Estimate total cost.
//           </div>
//           <div className="dark:text-white hover:bg-[#5CA9FF] hover:scale-105transition-all duration-300 ease-in-out text-[14px] cursor-pointer border-2 border-[#5CA9FF] px-2 md:px-4 py-2 rounded-lg flex gap-2 items-center">
//             <IoAlertCircleOutline className="text-[18px]" />
//             View full estimate.
//           </div>
//           <div className="dark:text-white hover:bg-[#5CA9FF] hover:scale-105transition-all duration-300 ease-in-out text-[14px] cursor-pointer border-2 border-[#5CA9FF] px-2 md:px-4 py-2 rounded-lg flex gap-2 items-center">
//             <IoAlertCircleOutline className="text-[18px]" />
//             Export a PDF.
//           </div>
//         </div>
//       )}
//       {isAI && (
//         <div className="flex flex-wrap gap-6 mt-2 mb-8 justify-center ">
//           {/* <div className="flex gap-2 items-center font-bold text-[14px] cursor-pointer text-[#5CA9FF]">
//             <IoMdLink size={24} />
//             <p>Copy Link</p>
//           </div> */}
//           <div className="flex gap-2 items-center font-bold text-[14px] cursor-pointer text-[#5CA9FF]">
//             <GoThumbsup size={24} />
//             <p>Good Response</p>
//           </div>
//           <div className="flex gap-2 items-center font-bold text-[14px] cursor-pointer text-[#5CA9FF]">
//             <GoThumbsdown size={24} />
//             <p>Bad Response</p>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default ChatComponent;

// import sanitizeHtml from "sanitize-html";
// import { GoThumbsdown, GoThumbsup } from "react-icons/go";
// import { IoAlertCircleOutline } from "react-icons/io5";
// import { useState, useMemo } from "react";
// import { FEEDBACK } from "../../constant";
// import httpRequest from "../../axios";

// const ChatComponent = ({ message, onAction }) => {
//   const isAI = message.sender === "AI";

//   // Preprocess text: convert newlines + Markdown bold (**text**) → <b>text</b>
//   const raw = useMemo(() => {
//     return (message.text || "")
//       .replace(/\n/g, "<br/>")
//       .replace(/\*\*(.*?)\*\*/g, "<b>$1</b>");
//   }, [message.text]);

//   // Sanitize after replacement
//   const cleanHtml = useMemo(
//     () =>
//       sanitizeHtml(raw, {
//         allowedTags: [
//           "b",
//           "i",
//           "em",
//           "strong",
//           "a",
//           "ul",
//           "ol",
//           "li",
//           "p",
//           "br",
//           "span",
//         ],
//         allowedAttributes: { a: ["href", "target", "rel"], span: ["class"] },
//       }),
//     [raw]
//   );

//   // Track per-button single-use (hide after first click)
//   const [clicked, setClicked] = useState({
//     estimateTotal: false,
//     viewFull: false,
//     exportPdf: false,
//   });

//   const allUsed =
//     clicked.estimateTotal && clicked.viewFull && clicked.exportPdf;

//   // --------------- FeedbackAPI ---------------

//   const feedbackApi = async (value) => {
//     try {
//       const response = await httpRequest.post(FEEDBACK, {
//         message_id: message.message_id,
//         feedback_type: value,
//       });
//       if (response.status === 200) {
//         console.log("Feedback submitted successfully");
//       } else {
//         console.error("Failed to submit feedback");
//       }
//     } catch (error) {
//       console.error("Error submitting feedback:", error);
//     }
//   };

//   const handleClick = (key, textToSend) => {
//     if (clicked[key]) return; // guard double-clicks
//     setClicked((prev) => ({ ...prev, [key]: true }));
//     // bubble up to parent to actually send the message & call API
//     onAction?.(textToSend);
//   };

//   return (
//     <div className="w-full max-w-3xl">
//       <div
//         className={`flex items-start gap-2.5 ${
//           isAI ? "justify-start" : "justify-end"
//         }`}
//       >
//         {isAI && (
//           <img className="w-8 h-8 rounded-full" src="/AI.svg" alt="AI" />
//         )}

//         <div
//           className={`flex flex-col gap-1 ${
//             message.fullView
//               ? "max-w-[90%] w-full"
//               : "md:max-w-[380px] max-w-[90%]"
//           }`}
//         >
//           {/* Sender name */}
//           <div
//             className={`flex items-center ${
//               isAI ? "justify-start" : "justify-end"
//             }`}
//           >
//             <span className="text-sm font-semibold text-gray-900 dark:text-white">
//               {isAI ? "AI" : "You"}
//             </span>
//           </div>

//           {/* Chat bubble */}
//           <div
//             className={`flex flex-col p-4 rounded-xl break-words ${
//               isAI
//                 ? "bg-[#FAFAFA] shadow-md dark:bg-[#1B2430] text-gray-900 dark:text-white rounded-es-xl"
//                 : "dark:bg-[#3F4854] bg-[#e8e9eb] shadow-md dark:text-white rounded-ee-xl"
//             }`}
//           >
//             {message.showContent !== "automatic" && message.component ? (
//               <div>{message.component}</div>
//             ) : (
//               <div
//                 className="text-sm font-normal"
//                 dangerouslySetInnerHTML={{ __html: cleanHtml }}
//               />
//             )}
//           </div>

//           {/* Time */}
//           <span
//             className={`text-xs mt-2 font-normal text-gray-500 dark:text-gray-400 ${
//               isAI ? "text-left" : "text-right"
//             }`}
//           >
//             {message.time}
//           </span>
//         </div>

//         {!isAI && (
//           <img className="w-8 h-8 rounded-full" src="/AI.svg" alt="User" />
//         )}
//       </div>

//       {/* Quick actions (only for AI + manual content). Hide row once all used */}
//       {isAI && message.showContent !== "automatic" && !allUsed && (
//         <div className="flex justify-center gap-2 md:gap-4 flex-wrap mt-2 mb-8">
//           {!clicked.estimateTotal && (
//             <button
//               onClick={() =>
//                 handleClick("estimateTotal", "Please show estimate total cost")
//               }
//               className="dark:text-white hover:bg-[#5CA9FF] hover:text-white hover:scale-105 transition-all duration-300 ease-in-out text-[14px] cursor-pointer border-2 border-[#5CA9FF] px-2 md:px-4 py-2 rounded-lg flex gap-2 items-center"
//             >
//               <IoAlertCircleOutline className="text-[18px]" />
//               Estimate total cost.
//             </button>
//           )}

//           {!clicked.viewFull && (
//             <button
//               onClick={() => handleClick("viewFull", "Generate full estimate")}
//               className="dark:text-white hover:bg-[#5CA9FF] hover:text-white hover:scale-105 transition-all duration-300 ease-in-out text-[14px] cursor-pointer border-2 border-[#5CA9FF] px-2 md:px-4 py-2 rounded-lg flex gap-2 items-center"
//             >
//               <IoAlertCircleOutline className="text-[18px]" />
//               View full estimate.
//             </button>
//           )}

//           {!clicked.exportPdf && (
//             <button
//               onClick={() => handleClick("exportPdf", "Please export the PDF")}
//               className="dark:text-white hover:bg-[#5CA9FF] hover:text-white hover:scale-105 transition-all duration-300 ease-in-out text-[14px] cursor-pointer border-2 border-[#5CA9FF] px-2 md:px-4 py-2 rounded-lg flex gap-2 items-center"
//             >
//               <IoAlertCircleOutline className="text-[18px]" />
//               Export a PDF.
//             </button>
//           )}
//         </div>
//       )}

//       {isAI && (
//         <div className="flex flex-wrap gap-6 mt-2 mb-8 justify-center">
//           <div
//             onClick={() => feedbackApi("good")}
//             className="flex gap-2 items-center font-bold text-[14px] cursor-pointer text-[#5CA9FF]"
//           >
//             <GoThumbsup size={24} />
//             <p>Good Response</p>
//           </div>
//           <div
//             onClick={() => feedbackApi("bad")}
//             className="flex gap-2 items-center font-bold text-[14px] cursor-pointer text-[#5CA9FF]"
//           >
//             <GoThumbsdown size={24} />
//             <p>Bad Response</p>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default ChatComponent;

import sanitizeHtml from "sanitize-html";
import { IoAlertCircleOutline } from "react-icons/io5";
import { useState, useMemo, useEffect } from "react";
import { FEEDBACK } from "../../constant";
import httpRequest from "../../axios";
import {
  FaRegThumbsUp,
  FaThumbsUp,
  FaRegThumbsDown,
  FaThumbsDown,
} from "react-icons/fa";
import ChatLoading from "../../pages/chat/loading";

const ChatComponent = ({ message, onAction }) => {
  const isAI = message.sender === "AI";

  // ---------- sanitize rendered HTML ----------
  const raw = useMemo(() => {
    return (message.text || "")
      .replace(/\n/g, "<br/>")
      .replace(/\*\*(.*?)\*\*/g, "<b>$1</b>");
  }, [message.text]);

  const cleanHtml = useMemo(
    () =>
      sanitizeHtml(raw, {
        allowedTags: [
          "b",
          "i",
          "em",
          "strong",
          "a",
          "ul",
          "ol",
          "li",
          "p",
          "br",
          "span",
          "img",
        ],
        allowedAttributes: {
          a: ["href", "target", "rel"],
          span: ["class"],
          img: ["src", "alt", "class", "width", "height"],
        },
      }),
    [raw]
  );

  // ---------- completion logic for feedback visibility ----------
  const isExplicitComplete = Boolean(
    message?.final ||
      message?.isFinal ||
      message?.done ||
      message?.complete ||
      message?.component ||
      message?.downloadURL
  );

  // Prefer an explicit flag from parent; otherwise infer completion
  const canShowFeedback =
    isAI &&
    (message?.canFeedback === true ||
      (message?.streaming === false &&
        (isExplicitComplete ||
          (!!message?.message_id &&
            (message?.text?.trim()?.length || 0) > 0))));

  // ---------- quick actions ----------
  const [clicked, setClicked] = useState({
    estimateTotal: false,
    viewFull: false,
    exportPdf: false,
  });
  const allUsed =
    clicked.estimateTotal && clicked.viewFull && clicked.exportPdf;

  const handleClick = (key, textToSend) => {
    if (clicked[key]) return;
    setClicked((prev) => ({ ...prev, [key]: true }));
    onAction?.(textToSend);
  };

  // ---------- feedback API ----------
  const [feedback, setFeedback] = useState(null);
  useEffect(() => {
    if (message?.feedback) setFeedback(message.feedback);
  }, [message?.feedback]);

  const feedbackApi = async (value) => {
    try {
      const mid =
        message.message_id ||
        message.id ||
        message.localId ||
        message?.meta?.message_id ||
        null;

      if (!mid) return;
      await httpRequest.post(FEEDBACK, {
        message_id: mid,
        feedback_type: value,
      });
    } catch (error) {
      console.error("Error submitting feedback:", error);
    }
  };
  
  return (
    <div className="w-full sm:max-w-3xl ">
      <div
        className={`flex items-start gap-2.5 ${
          isAI ? "justify-start" : "justify-end"
        }`}
      >
        {isAI && (
          <div className="w-8 h-8 bg-[#5ca9ff] md:flex items-center justify-center p-1.5 rounded-full hidden ">
            <img src="/icons/icon.svg" alt="AI" />
          </div>
        )}

        {isAI && message.streaming && !(message.text?.trim()?.length > 0) ? (
          <div className="py-1">
            <ChatLoading />
          </div>
        ) : (
          <div
            className={`flex flex-col gap-1 ${
              message.fullView
                ? "sm:max-w-[90%]  w-full"
                : "md:max-w-[380px] sm:max-w-[90%]"
            }`}
          >
            <div
              className={`flex items-center ${
                isAI ? "justify-start" : "justify-end"
              }`}
            >
              <span className="text-sm font-semibold text-gray-900 dark:text-white">
                {isAI ? "AI" : "You"}
              </span>
            </div>

            <div
              className={`flex flex-col p-4 rounded-xl break-words ${
                isAI
                  ? "bg-[#FAFAFA] shadow-md dark:bg-[#1B2430] text-gray-900 dark:text-white rounded-es-xl"
                  : "dark:bg-[#3F4854] bg-[#e8e9eb] shadow-md dark:text-white rounded-ee-xl"
              }`}
              style={{
                minHeight: 20,
                whiteSpace: "pre-wrap",
                wordBreak: "break-word",
              }}
            >
              {message.showContent !== "automatic" && message.component ? (
                <div>{message.component}</div>
              ) : (
                <div
                  className="text-sm font-normal"
                  dangerouslySetInnerHTML={{ __html: cleanHtml }}
                />
              )}
            </div>

            <span
              className={`text-xs mt-2 font-normal text-gray-500 dark:text-gray-400 ${
                isAI ? "text-left" : "text-right"
              }`}
            >
              {message.time}
            </span>
          </div>
        )}
        {!isAI && (
          <div className="w-8 h-8 hidden md:block">
            <img src="/icons/profile.png" alt="User" />
          </div>
        )}
      </div>

      {/* Quick actions appear only when message is complete AND this block isn't automatic */}
      {isAI &&
        message.showContent !== "automatic" &&
        !allUsed &&
        canShowFeedback && (
          <div className="flex justify-center gap-2 md:gap-4 flex-wrap mt-2 mb-8">
            {!clicked.viewFull && (
              <button
                onClick={() =>
                  handleClick("viewFull", "Generate full estimate")
                }
                className="dark:text-white hover:bg-[#5CA9FF] hover:text-white hover:scale-105 transition-all duration-300 ease-in-out text-[14px] cursor-pointer border-2 border-[#5CA9FF] px-2 md:px-4 py-2 rounded-lg flex gap-2 items-center"
              >
                <IoAlertCircleOutline className="text-[18px]" />
                View full estimate.
              </button>
            )}

            {!clicked.exportPdf && (
              <button
                onClick={() => handleClick("exportPdf", "Export PDF")}
                className="dark:text-white hover:bg-[#5CA9FF] hover:text-white hover:scale-105 transition-all duration-300 ease-in-out text-[14px] cursor-pointer border-2 border-[#5CA9FF] px-2 md:px-4 py-2 rounded-lg flex gap-2 items-center"
              >
                <IoAlertCircleOutline className="text-[18px]" />
                Export a PDF.
              </button>
            )}
          </div>
        )}

      {/* Thumbs feedback — ONLY when complete */}
      {isAI && canShowFeedback && (
        <div className="flex flex-wrap gap-6 mt-2 mb-8 justify-center">
          {feedback !== "bad" && (
            <button
              type="button"
              aria-pressed={feedback === "good"}
              onClick={async () => {
                if (feedback) return;
                setFeedback("good");
                await feedbackApi("good");
              }}
              className="flex gap-2 items-center font-bold text-[14px] cursor-pointer text-[#5CA9FF]"
            >
              {feedback === "good" ? (
                <FaThumbsUp size={22} />
              ) : (
                <FaRegThumbsUp size={22} />
              )}
              <span>Good Response</span>
            </button>
          )}

          {feedback !== "good" && (
            <button
              type="button"
              aria-pressed={feedback === "bad"}
              onClick={async () => {
                if (feedback) return;
                setFeedback("bad");
                await feedbackApi("bad");
              }}
              className="flex gap-2 items-center font-bold text-[14px] cursor-pointer text-[#5CA9FF]"
            >
              {feedback === "bad" ? (
                <FaThumbsDown size={22} />
              ) : (
                <FaRegThumbsDown size={22} />
              )}
              <span>Bad Response</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default ChatComponent;
