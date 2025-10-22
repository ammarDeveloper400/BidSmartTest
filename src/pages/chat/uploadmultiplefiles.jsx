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
import { FaStop } from "react-icons/fa";
import { FiPlus } from "react-icons/fi";
import ChatComponent from "../../components/chat";
import TypingWelcome from "../../components/animation";
import ChatLoading from "./loading";
import InitialParseData from "../../components/chat/IntialParsedData";
import { AI_CHAT, CHAT_HISTORY } from "../../constant";
import httpRequest from "../../axios";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { upsertChat } from "../../store/chatSlice";

const MAX_FILE_MB = 40; // optional cap

const ChatInterface = () => {
  const [message, setMessage] = useState("");
  const [iqChat, setIqChat] = useState([]);
  const [loading, setLoading] = useState(false);

  const [pendingFiles, setPendingFiles] = useState([]); // << multiple files buffer
  const [wasAborted, setWasAborted] = useState(false);

  const lastPromptRef = useRef("");
  const abortRef = useRef(null);
  const textareaRef = useRef(null);
  const bottomRef = useRef(null);
  const fileInputRef = useRef(null);

  const navigate = useNavigate();
  const { id } = useParams();
  const dispatch = useDispatch();

  /* -------------------- UI helpers -------------------- */
  const formatBytes = (n) => {
    if (!n && n !== 0) return "";
    const kb = 1024, mb = kb * 1024;
    if (n >= mb) return `${(n / mb).toFixed(1)} MB`;
    if (n >= kb) return `${(n / kb).toFixed(0)} KB`;
    return `${n} B`;
  };

  const addFiles = (fileList) => {
    const arr = Array.from(fileList || []);
    if (!arr.length) return;

    const valid = [];
    const errors = [];

    arr.forEach((f) => {
      if (f.type !== "application/pdf") {
        errors.push(`❌ ${f.name}: Only PDF allowed`);
        return;
      }
      if (f.size > MAX_FILE_MB * 1024 * 1024) {
        errors.push(`❌ ${f.name}: Exceeds ${MAX_FILE_MB}MB`);
        return;
      }
      // avoid duplicates by name+size
      const already = pendingFiles.some(
        (p) => p.name === f.name && p.size === f.size && p.lastModified === f.lastModified
      );
      if (!already) valid.push(f);
    });

    if (valid.length) setPendingFiles((prev) => [...prev, ...valid]);
    if (errors.length) toast.warn(errors.join("\n"));
  };

  /* -------------------- Effects -------------------- */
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

  // ESC to cancel
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") handleStop();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [loading]);

  // Abort on unmount / id change
  useEffect(() => {
    return () => {
      if (abortRef.current) abortRef.current.abort();
    };
  }, [id]);

  /* -------------------- Chat helpers -------------------- */
  const sendMessage = (text, sender, showContent = "automatic", component = null, fullView = false) => {
    const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    setIqChat((prev) => [...prev, { text, sender, time, showContent, component, fullView }]);
    setMessage("");
  };

  const handleSend = () => {
    if ((!message.trim() && pendingFiles.length === 0) || loading) return;

    setWasAborted(false);
    lastPromptRef.current = message;

    // Show a consolidated "User" bubble: message + file list (if any)
    const fileNote =
      pendingFiles.length > 0
        ? `\n\n📎 ${pendingFiles.length} file${pendingFiles.length > 1 ? "s" : ""} attached:\n` +
          pendingFiles.map((f) => `• ${f.name} (${formatBytes(f.size)})`).join("\n")
        : "";

    if (message.trim()) sendMessage(message + fileNote, "User");
    else sendMessage(fileNote.trim(), "User");

    simpleChatAPI(message, pendingFiles);
    // clear the chip preview immediately (mirrors ChatGPT)
    setPendingFiles([]);
  };

  const handlePlusClick = () => fileInputRef.current?.click();

  const handleFileChange = (e) => {
    addFiles(e.target.files);
    e.target.value = ""; // allow re-choosing same files later
  };

  const handleDrop = (e) => {
    e.preventDefault();
    if (loading) return;
    addFiles(e.dataTransfer?.files);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  // Stop / Continue
  const handleStop = () => {
    if (loading && abortRef.current) {
      abortRef.current.abort();
      setWasAborted(true);
    }
  };

  const handleContinue = () => {
    if (!lastPromptRef.current || loading) return;
    setWasAborted(false);
    // don’t re-send previous files on Continue (just like ChatGPT)
    sendMessage(lastPromptRef.current, "User");
    simpleChatAPI(lastPromptRef.current, []);
  };

  /* -------------------- API core with AbortController -------------------- */
  const simpleChatAPI = useCallback(
    async (msgText, files = []) => {
      setLoading(true);
      const controller = new AbortController();
      abortRef.current = controller;

      try {
        const formData = new FormData();
        formData.append("message", msgText || "");
        formData.append("chat_id", id || "");

        // Attach multiple PDFs.
        // Most servers accept repeated keys: formData.append('file', file) for each.
        // If your backend expects `files[]`, switch the key below to 'files[]'.
        files.forEach((f) => formData.append("file", f));

        const response = await httpRequest.post(AI_CHAT, formData, {
          signal: controller.signal,
          headers: { "Content-Type": "multipart/form-data" },
        });

        if (response.status === 200) {
          const data = response.data;

          // Plain text
          if (data?.message) sendMessage(data.message, "AI");

          // Parsed content preview (if your API returns it alongside the text path)
          if (data?.parsed_content) {
            sendMessage(
              "",
              "AI",
              "manual",
              <InitialParseData responseData={data?.parsed_content} fileName={data?.filename} />,
              true
            );
          }

          // Chat routing
          if (data?.chat_id) {
            if (!id) {
              dispatch(upsertChat({ chat_id: data.chat_id, name: data?.chat_name }));
              navigate(`/chat/${data.chat_id}`);
            }
          }

          return data;
        } else if (response?.status === 401) {
          toast.error("Session expired. Please log in again.");
        }
      } catch (error) {
        const errCode = error?.code || error?.name;
        if (errCode === "ERR_CANCELED" || errCode === "CanceledError" || errCode === "AbortError") {
          sendMessage("⏹️ Generation stopped.", "AI");
          return;
        }

        sendMessage(error.response?.data?.detail || "Something went wrong.", "AI");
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
        abortRef.current = null;
      }
    },
    [id, dispatch, navigate]
  );

  /* -------------------- Chat History -------------------- */
  const mapChatHistory = (data) => {
    const messages = [];
    (data || []).forEach((item) => {
      const time = new Date(item.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

      if (item.user_message?.text) {
        messages.push({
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
          text: item.ai_response.text,
          sender: "AI",
          time,
          showContent: "automatic",
          component: null,
          fullView: false,
        });

        if (item.complete_response_data?.parsed_content) {
          messages.push({
            text: item.ai_response.text,
            sender: "AI",
            time,
            showContent: "parsed",
            component: (
              <InitialParseData responseData={item.complete_response_data.parsed_content} />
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
      const messages = mapChatHistory(response?.data?.complete_responses || []);
      setIqChat(messages);
    } catch (error) {
      console.error("Error fetching chat history:", error.response?.data || error);
    }
  };

  useEffect(() => {
    if (id) chatHistory();
    else setIqChat([]);
  }, [id]);

  /* -------------------- Render -------------------- */
  return (
    <div>
      <div className="flex flex-col items-center justify-between h-[calc(100vh-100px)] scrollbar-hide">
        {/* Chat area */}
        <div className="overflow-auto h-[calc(100vh-180px)] scrollbar-hide w-full max-w-3xl p-3 space-y-3">
          {iqChat.length === 0 ? (
            <div className="flex flex-col gap-4 items-center h-full justify-center">
              <TypingWelcome />
            </div>
          ) : (
            <>
              {iqChat.map((msg, index) => (
                <ChatComponent key={index} message={msg} />
              ))}
              {loading && <ChatLoading />}
            </>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input + files row (drag & drop on the whole bar) */}
        <div
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          className="flex flex-col w-full max-w-3xl gap-2"
        >
          {/* File chip preview */}
          {pendingFiles.length > 0 && (
            <div className="flex gap-2 overflow-x-auto px-1 pb-1 scrollbar-hide">
              {pendingFiles.map((f, idx) => (
                <div
                  key={`${f.name}-${f.size}-${f.lastModified}-${idx}`}
                  className="flex items-center gap-2 bg-black/5 dark:bg-white/10 border border-black/10 dark:border-white/10 rounded-xl px-2 py-1 shrink-0"
                  title={f.name}
                >
                  <span className="text-xs font-medium truncate max-w-[160px]">
                    {f.name}
                  </span>
                  <span className="text-[10px] opacity-60">{formatBytes(f.size)}</span>
                  <button
                    onClick={() =>
                      setPendingFiles((prev) => prev.filter((_, i) => i !== idx))
                    }
                    className="text-xs opacity-70 hover:opacity-100"
                    aria-label={`Remove ${f.name}`}
                    title="Remove"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="flex items-end gap-2 shadow-[0_0_15px_0_rgba(255,255,255,0.20)] border border-[#797979] bg-gray-100 dark:bg-[#2C2C2C] rounded-2xl px-2 py-2">
            {/* + / file */}
            <button
              onClick={handlePlusClick}
              className="p-2 dark:text-white opacity-40 disabled:opacity-30"
              disabled={loading}
              title={loading ? "Finish or stop current reply first" : "Upload PDF(s)"}
            >
              <FiPlus size={20} />
            </button>

            <input
              type="file"
              accept="application/pdf"
              ref={fileInputRef}
              multiple
              style={{ display: "none" }}
              onChange={handleFileChange}
            />

            {/* Textarea */}
            <textarea
              ref={textareaRef}
              className="flex-1 resize-none bg-transparent focus:outline-none text-sm text-black dark:text-white placeholder-gray-400 py-2 max-h-32 overflow-y-auto scrollbar-hide disabled:opacity-70"
              rows={1}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={
                loading
                  ? "Generating… (press Esc to stop)"
                  : pendingFiles.length
                  ? `Send a message with ${pendingFiles.length} file${pendingFiles.length > 1 ? "s" : ""}…`
                  : "Send a message..."
              }
              disabled={loading}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
            />

            {/* Actions: Stop / Continue / Send */}
            {loading ? (
              <button onClick={handleStop} className="p-2 text-red-400 hover:text-red-500" title="Stop generating">
                <FaStop size={20} />
              </button>
            ) : wasAborted ? (
              <button onClick={handleContinue} className="p-2 text-[#5CA9FF] hover:opacity-80" title="Continue">
                Continue
              </button>
            ) : (
              <button onClick={handleSend} className="p-2 text-[#5CA9FF] hover:opacity-80" title="Send">
                <IoSend size={20} />
              </button>
            )}
          </div>

          {/* Small hint for DnD */}
          <div className="text-[11px] text-center opacity-60">
            Tip: drag & drop PDFs anywhere on the input bar.
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;
