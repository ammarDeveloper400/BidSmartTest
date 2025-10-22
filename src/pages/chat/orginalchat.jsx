/* eslint-disable react-hooks/exhaustive-deps */
// import React, { useEffect, useRef, useState } from "react";
// import { IoSend } from "react-icons/io5";
// import ChatComponent from "../../components/chat";
// import TypingWelcome from "../../components/animation";

// const ChatInterface = () => {
//   const [message, setMessage] = useState("");
//   const textareaRef = useRef(null);
//   const [iqChat, setIqChat] = useState([]);

//   const handleSend = () => {
//     if (!message.trim()) return;
//     console.log("Send:", message);
//     setMessage("");
//   };

//   // Auto-resize textarea
//   useEffect(() => {
//     if (textareaRef.current) {
//       textareaRef.current.style.height = "auto"; // reset
//       textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
//     }
//   }, [message]);

//   const handleChat = () => {
//     console.log("Send:");
//     sendMessage("Abdul", "AI");
//   };

//   const sendMessage = (
//     message,
//     sender,
//     showContent = "automatic",
//     component = null
//   ) => {
//     const newMessage = {
//       text: message,
//       sender,
//       showContent,
//       component,
//     };

//     // Use functional state update to avoid stale state issues
//     setIqChat((prevChat) => {
//       const updatedChat = [...prevChat, newMessage];
//       console.log("Updated Chat:", updatedChat);
//       return updatedChat;
//     });

//     setMessage("");
//   };

//   return (
//     <div>
//       <div className="flex flex-col items-center justify-between h-[calc(100vh-100px)] scrollbar-hide">
//         <div className="overflow-auto h-[calc(100vh-180px)] scrollbar-hide w-full max-w-3xl">
//           {iqChat.length === 0 && (
//             <div className="flex flex-col gap-4 items-center h-full justify-center">
//               <TypingWelcome startChatting={handleChat} />
//             </div>
//           )}
//           {iqChat.length > 0 && <ChatComponent />}
//         </div>
//         <div className="flex shadow-[0_0_15px_0_rgba(255,255,255,0.20)] border border-[#797979] items-end gap-2 w-full max-w-3xl bg-gray-100 dark:bg-[#2C2C2C] rounded-2xl px-4 py-2">
//           {/* Input */}
//           <textarea
//             ref={textareaRef}
//             className="flex-1  resize-none bg-transparent focus:outline-none text-sm text-black dark:text-white placeholder-gray-400 py-2 max-h-32 overflow-y-auto scrollbar-hide"
//             rows={1}
//             value={message}
//             onChange={(e) => setMessage(e.target.value)}
//             placeholder="Send a message..."
//             onKeyDown={(e) => {
//               if (e.key === "Enter" && !e.shiftKey) {
//                 e.preventDefault();
//                 handleSend();
//               }
//             }}
//           />

//           {/* Send button */}
//           <button
//             onClick={handleSend}
//             className="p-2 text-[#5CA9FF] hover:text-blue-600 transition"
//           >
//             <IoSend size={20} />
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ChatInterface;

// import React, { useEffect, useRef, useState } from "react";
// import { IoSend } from "react-icons/io5";
// import ChatComponent from "../../components/chat";
// import TypingWelcome from "../../components/animation";
// import Button from "../../components/UI/button/Button";
// import ChatLoading from "./loading";
// import FileUpload from "../../components/chat/fileUpload";
// import InitialParseData from "../../components/chat/IntialParsedData";
// import { UPLOAD_PDF_FILE } from "../../constant";
// import httpRequest from "../../axios";
// import { FaPlus } from "react-icons/fa";
// const ChatInterface = () => {
//   const [message, setMessage] = useState("");
//   const textareaRef = useRef(null);
//   const [iqChat, setIqChat] = useState([]);
//   const bottomRef = useRef(null);
//   const [loading, setLoading] = useState(false);
//   const [uploadedFile, setUploadedFile] = useState(null);
//   console.log("uploadedFile", uploadedFile);

//   useEffect(() => {
//     if (textareaRef.current) {
//       textareaRef.current.style.height = "auto";
//       textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
//     }
//   }, [message]);

//   // Auto-scroll when new message comes
//   useEffect(() => {
//     bottomRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [iqChat, loading]);

//   // Push new message
//   const sendMessage = (
//     text,
//     sender,
//     showContent = "automatic",
//     component = null,
//     fullView = false
//   ) => {
//     const time = new Date().toLocaleTimeString([], {
//       hour: "2-digit",
//       minute: "2-digit",
//     });
//     setIqChat((prev) => [
//       ...prev,
//       { text, sender, time, showContent, component, fullView },
//     ]);
//     setMessage("");
//   };

//   // Handle send from input
//   const handleSend = () => {
//     if (!message.trim()) return;

//     // Add user message
//     sendMessage(message, "User");

//     // Simple flow logic
//     if (iqChat.length === 1) {
//       setLoading(true);
//       setTimeout(() => {
//         setLoading(false);
//         sendMessage(
//           `Thank you ${message}! 🙏 May I know your company name to give you a better estimate?`,
//           "AI"
//         );
//       }, 1000);
//     } else if (iqChat.length === 3) {
//       setLoading(true);
//       setTimeout(() => {
//         setLoading(false);
//         // First AI message
//         sendMessage(
//           `Great! Thanks for sharing about your company ${message}. 🚀`,
//           "AI"
//         );

//         // 👇 Instead of sending text, send FileUpload component
//         setTimeout(() => {
//           sendMessage(
//             "",
//             "AI",
//             "manual",
//             // <FileUpload sendMessage={sendMessage} />
//             <FileUpload files={handleFileUpload} sendMessage={sendMessage} />
//           );
//         }, 1000);
//       }, 1200);
//     }
//   };

//   const handleChat = () => {
//     sendMessage(
//       "Hello 👋 I’m your AI assistant. May I know your name so I can address you properly?",
//       "AI"
//     );
//   };

//   const handleFileUpload = async (file) => {
//     console.log("File received in parent:", file);
//     setUploadedFile(file);

//     // Optional: also add file name as a chat message
//     sendMessage(` ${file.name}`, "User");

//     const response = await uploadPdfApi(file);
//     if (response) {
//       sendMessage(
//         "",
//         "AI",
//         "manual",
//         <InitialParseData responseData={response} />,
//         true
//       );
//     }
//   };

//   // ------------------------ Upload PDF API ------------------------
//   const uploadPdfApi = async (file) => {
//     const formData = new FormData();
//     formData.append("file", file);
//     setLoading(true);

//     try {
//       const response = await httpRequest.post(UPLOAD_PDF_FILE, formData, {
//         headers: {
//           "Content-Type": "multipart/form-data",
//         },
//       });
//       if (response.status === 200) {
//         const data = response?.data;
//         console.log("Fetched file data:", data);
//         return data;
//       }
//       console.log("File uploaded successfully:", response.data);
//     } catch (error) {
//       console.error("Error uploading file:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // const fileUpload = () => {
//   //   sendMessage(
//   //     "",
//   //     "AI",
//   //     "manual",
//   //     <FileUpload files={handleFileUpload} sendMessage={sendMessage} />
//   //   );
//   // };

//   return (
//     <div>
//       <div className="flex flex-col items-center justify-between h-[calc(100vh-100px)] scrollbar-hide">
//         {/* Chat area */}
//         <div className="overflow-auto h-[calc(100vh-180px)] scrollbar-hide w-full max-w-3xl p-3 space-y-3">
//           {iqChat.length === 0 ? (
//             <div className="flex flex-col gap-4 items-center h-full justify-center">
//               <TypingWelcome startChatting={handleChat} />
//             </div>
//           ) : (
//             <>
//               {iqChat.map((msg, index) => (
//                 <ChatComponent key={index} message={msg} />
//               ))}
//               {loading && <ChatLoading />}
//             </>
//           )}
//           <div ref={bottomRef} />
//         </div>

//         {/* Upload Blueprint Button */}
//         {/* <div className="pb-4">
//           <Button variant="outline" className="py-2" onClick={fileUpload}>
//             Upload Your BluePrint
//           </Button>
//         </div> */}

//         {/* Input box */}
//         <div className="flex shadow-[0_0_15px_0_rgba(255,255,255,0.20)] border border-[#797979] items-end gap-2 w-full max-w-3xl bg-gray-100 dark:bg-[#2C2C2C] rounded-2xl px-2 py-2">
//           <button
//             onClick={uploadPdfApi}
//             className="p-2 text-[#5CA9FF] hover:text-blue-600 transition"
//           >
//             <FaPlus size={20} />
//           </button>
//           <textarea
//             ref={textareaRef}
//             className="flex-1 resize-none bg-transparent focus:outline-none text-sm text-black dark:text-white placeholder-gray-400 py-2 max-h-32 overflow-y-auto scrollbar-hide"
//             rows={1}
//             value={message}
//             onChange={(e) => setMessage(e.target.value)}
//             placeholder="Send a message..."
//             onKeyDown={(e) => {
//               if (e.key === "Enter" && !e.shiftKey) {
//                 e.preventDefault();
//                 handleSend();
//               }
//             }}
//           />
//           <button
//             onClick={handleSend}
//             className="p-2 text-[#5CA9FF] hover:text-blue-600 transition"
//           >
//             <IoSend size={20} />
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ChatInterface;

import { useCallback, useEffect, useRef, useState } from "react";
import { IoSend } from "react-icons/io5";
import ChatComponent from "../../components/chat";
import TypingWelcome from "../../components/animation";
import ChatLoading from "./loading";
import InitialParseData from "../../components/chat/IntialParsedData";
import { AI_CHAT, CHAT_HISTORY } from "../../constant";
import httpRequest from "../../axios";
import { FiPlus } from "react-icons/fi";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { upsertChat } from "../../store/chatSlice";
import GenericEstimate from "../../components/estimate/GenericEstimate";
import PdfViewer from "./PdfViewer";
import LogoUploadCard from "./UploadLogo";
import ImagePreview from "./ImagePreview";

const ChatInterface = () => {
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const textareaRef = useRef(null);
  const [iqChat, setIqChat] = useState([]);
  const bottomRef = useRef(null);
  const [loading, setLoading] = useState(false);
  // eslint-disable-next-line no-unused-vars
  const [uploadedFile, setUploadedFile] = useState(null);
  const fileInputRef = useRef(null);
  const { id } = useParams();
  const dispatch = useDispatch();
  const [responseFileID, setResponseFileID] = useState(null);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [message]);

  // Auto-scroll
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [iqChat, loading]);

  const sendMessage = (
    message_id = null,
    feedback = "",
    text,
    sender,
    showContent = "automatic",
    component = null,
    fullView = false
  ) => {
    const time = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    setIqChat((prev) => [
      ...prev,
      {
        message_id,
        feedback,
        text,
        sender,
        time,
        showContent,
        component,
        fullView,
      },
    ]);
    setMessage("");
  };

  const handleSend = () => {
    if (!message.trim()) return;
    sendMessage(null, "", message, "User");
    simpleChatAPI(message);
  };

  const handleQuickAction = (text) => {
    sendMessage(null, "", text, "User");
    simpleChatAPI(text);
  };

  // 🔹 Trigger file selector
  const handlePlusClick = () => {
    fileInputRef.current.click();
  };

  // Handle file selection
  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (file.type !== "application/pdf") {
      alert("Only PDF files are allowed!");
      return;
    }

    setUploadedFile(file);
    sendMessage(null, "", `📄 ${file.name}`, "User");

    const response = await simpleChatAPI(file.name, file);
    if (response) {
      sendMessage(
        response?.message_id,
        response?.feedback || "",
        "",
        "AI",
        "manual",
        <InitialParseData
          responseData={response?.parsed_content}
          fileName={response?.filename}
        />,
        true
      );
    }
  };

  const simpleChatAPI = useCallback(
    async (message, file = null, logo = null) => {
      setLoading(true);
      try {
        const formData = new FormData();
        formData.append("message", message);
        formData.append("chat_id", id || "");
        if (file) formData.append("file", file);
        const FileID = localStorage.getItem("responseFileID");
        console.log("File ID:", FileID);
        if (FileID) formData.append("file_id", FileID);
        if (logo) formData.append("logo", logo);

        const response = await httpRequest.post(AI_CHAT, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });

        if (response.status === 200) {
          const data = response.data;
          if (data?.file_id !== null && data?.file_id !== undefined) {
            setResponseFileID(data?.file_id);
            localStorage.setItem(responseFileID, data?.file_id);
            console.log("File ID set:", data?.file_id);
          }
          sendMessage(
            data?.message_id,
            data?.feedback || "",
            data.message,
            "AI"
          );

          if (data?.estimates?.length > 0 && data?.pdf_content === null) {
            sendMessage(
              data?.message_id,
              data?.feedback || "",
              "",
              "AI",
              "manual",
              <GenericEstimate data={data?.estimates[0]} />,
              true
            );
          }
          if (data?.pdf_content !== null) {
            sendMessage(
              data?.message_id,
              data?.feedback || "",
              "",
              "AI",
              "manual",
              <PdfViewer responseData={data} />
            );
          }
          if (data?.step === "PDF Export - Logo Request") {
            sendMessage(
              data?.message_id,
              data?.feedback || "",
              "",
              "AI",
              "manual",

              <LogoUploadCard
                onUpload={async (file, dataUrl) => {
                  console.log("Data URL:", dataUrl);
                  try {
                    sendMessage(null, "", `${file}`, "User", "custom", <ImagePreview src={dataUrl} />);
                    const response = await simpleChatAPI( "Export PDF",  null, file);
                    console.log("API Response:", response);
                  } catch (error) {
                    console.error("Error uploading file:", error);
                  }
                }}
                // onSkip={() => {
                //   sendMessage(null, "", "Skip Logo", "User");
                //   simpleChatAPI("Skip Logo");
                // }}
              />
            );
          }

          if (data?.chat_id) {
            if (!id) {
              dispatch(
                upsertChat({
                  chat_id: data?.chat_id,
                  name: data?.chat_name,
                })
              );
              navigate(`/chat/${data.chat_id}`);
            }
          }
          return data;
        } else {
          if (response?.status === 401) {
            toast.error("Session expired. Please log in again.");
          }
        }
      } catch (error) {
        sendMessage(
          error.response?.data?.detail || "Something went wrong.",
          "AI"
        );
        if (error?.response?.status === 401) {
          toast.error("Session expired. Please log in again.");
          localStorage.removeItem("UserAuthData");
          navigate("/signin");
          return;
        }
        toast.error(error.response?.data?.detail || "Something went wrong.");
        throw error;
      } finally {
        setLoading(false);
      }
    },
    [id, dispatch, navigate]
  );

  // -------------------- Chat History ----------------------
  const mapChatHistory = (data) => {
    const messages = [];
    data.forEach((item) => {
      const time = new Date(item.timestamp).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });
      if (item?.file_id !== null && item?.file_id !== undefined) {
        setResponseFileID(item?.file_id);
        localStorage.setItem("responseFileID", item?.file_id);
      }
      if (item.user_message?.text) {
        messages.push({
          message_id: item.message_id,
          feedback: item.feedback_type || "",
          text: item.user_message.text,
          sender: "User",
          time,
          showContent: "automatic",
          component: null,
          fullView: false,
        });
      }

      if (item.ai_response?.text) {
        messages.push({
          message_id: item.message_id,
          feedback: item.feedback_type || "",
          text: item.ai_response.text,
          sender: "AI",
          time,
          showContent: "automatic",
          component: null,
          fullView: false,
        });

        if (item.complete_response_data?.parsed_content) {
          messages.push({
            message_id: item.message_id,
            feedback: item.feedback_type || "",
            text: item.ai_response.text,
            sender: "AI",
            time,
            showContent: "parsed",
            component: (
              <InitialParseData
                responseData={item.complete_response_data.parsed_content}
              />
            ),
            fullView: true,
          });
        }

        if (item.complete_response_data?.estimates?.length > 0) {
          messages.push({
            message_id: item.message_id,
            feedback: item.feedback_type || "",
            text: item.ai_response.text,
            sender: "AI",
            time,
            showContent: "Estimate",
            component: (
              <GenericEstimate
                data={item.complete_response_data.estimates[0]}
              />
            ),
            fullView: true,
          });
        }
        if (item.complete_response_data?.estimates?.length > 0) {
          messages.push({
            message_id: item.message_id,
            feedback: item.feedback_type || "",
            text: item.ai_response.text,
            sender: "AI",
            time,
            showContent: "Estimate",
            component: (
              <GenericEstimate
                data={item.complete_response_data.estimates[0]}
              />
            ),
            fullView: true,
          });
        }
      }
    });
    return messages;
  };

  const chatHistory = async () => {
    setIqChat([]);
    try {
      const response = await httpRequest.get(CHAT_HISTORY(id));
      const messages = mapChatHistory(response?.data?.complete_responses);
      setIqChat(messages);
    } catch (error) {
      console.error(
        "Error fetching chat history:",
        error.response?.data || error
      );
    }
  };

  useEffect(() => {
    if (id) {
      if (iqChat.length == 0) {
        chatHistory();
      }
    } else {
      setIqChat([]);
    }
  }, [id]);

  return (
    <div>
      <div className="flex flex-col items-center justify-between h-[calc(100vh-100px)] scrollbar-hide">
        {/* Chat area */}
        <div className="overflow-auto h-[calc(100vh-180px)] scrollbar-hide w-full max-w-3xl p-3 space-y-3">
          {iqChat.length === 0 ? (
            <div className="flex flex-col gap-4 items-center h-full justify-center">
              <div class="typewriter">
                <p class="typing-text dark:text-white text-black font-bold text-2xl md:text-4xl text-center">
                  Welcome to the ConstructIQ.
                </p>
                <p className="dark:text-white/50 font-semibold mt-2 text-md  text-center">
                  How may I assist you today with your construction needs?
                </p>
              </div>
            </div>
          ) : (
            <>
              {iqChat.map((msg, index) => (
                <ChatComponent
                  key={index}
                  message={msg}
                  onAction={handleQuickAction}
                />
              ))}
              {loading && <ChatLoading />}
            </>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input area */}
        <div className="flex shadow-[0_0_15px_0_rgba(255,255,255,0.20)] border border-[#797979] items-end gap-2 w-full max-w-3xl bg-gray-100 dark:bg-[#2C2C2C] rounded-2xl px-2 py-2">
          <button
            onClick={handlePlusClick}
            className="p-2 dark:text-white opacity-40"
            aria-label="Attach file"
          >
            <FiPlus size={20} />
          </button>

          <input
            type="file"
            accept="application/pdf"
            ref={fileInputRef}
            style={{ display: "none" }}
            onChange={handleFileChange}
          />

          <textarea
            ref={textareaRef}
            className="flex-1 resize-none bg-transparent focus:outline-none text-sm text-black dark:text-white placeholder-gray-400 py-2 max-h-32 overflow-y-auto scrollbar-hide"
            rows={1}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Send a message..."
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
          />
          <button onClick={handleSend} className="p-2 text-[#5CA9FF]">
            <IoSend size={20} />
          </button>
        </div>
      </div>

      {/* <div>
        <InitialParseData responseData={JSON_DATA} />
      </div> */}
    </div>
  );
};

export default ChatInterface;
