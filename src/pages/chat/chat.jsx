/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
import { useCallback, useEffect, useRef, useState } from "react";
import { IoSend } from "react-icons/io5";
import ChatComponent from "../../components/chat";
import InitialParseData from "../../components/chat/IntialParsedData";
import { AI_CHAT, CHAT_HISTORY } from "../../constant";
import { FiPlus } from "react-icons/fi";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { upsertChat } from "../../store/chatSlice";
import GenericEstimate from "../../components/estimate/GenericEstimate";
import PdfViewer from "./PdfViewer";
import LogoUploadCard from "./UploadLogo";
import ImagePreview from "./ImagePreview";
import httpRequest from "../../axios";
import UploadModal from "../../components/chat/UploadModal";

/* ----------------------- tiny helpers ----------------------- */
const nowHHMM = () =>
  new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

const getToken = () => {
  try {
    const raw = localStorage.getItem("UserAuthData");
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed?.token || parsed?.access_token || null;
  } catch {
    return null;
  }
};

/* ------------------------------------------------------------ */

const ChatInterface = () => {
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const textareaRef = useRef(null);
  const [iqChat, setIqChat] = useState([]);
  const bottomRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);
  const fileInputRef = useRef(null);
  const { id } = useParams();
  const dispatch = useDispatch();
  const [responseFileID, setResponseFileID] = useState(null);
  const [ historyLoading, setHistoryLoading ] = useState(false)

  // NEW: modal toggle
  const [showUpload, setShowUpload] = useState(false);

  /* ---------- autoresize ---------- */
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [message]);

  /* ---------- autoscroll ---------- */
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [iqChat, loading, isStreaming]);

  const pushUserBubble = (text) => {
    setIqChat((prev) => [
      ...prev,
      {
        id: `user_${Date.now()}`,
        message_id: null,
        feedback: "",
        text,
        sender: "User",
        time: nowHHMM(),
        showContent: "automatic",
        component: null,
        fullView: false,
        streaming: false,
        canFeedback: false,
      },
    ]);
  };

  const getPromptForFiles = (files) => {
    if (!files || files.length === 0) return "Analyze this document";

    if (files.length === 1) {
      const name = files[0].name.toLowerCase();
      if (name.endsWith(".pdf")) return "Analyze this PDF";
      if (/\.(png|jpg|jpeg)$/.test(name)) return "Analyze this image";
      return "Analyze this document";
    }

    // multiple
    const count = files.length;
    const hasPdf = files.some((f) => f.name.toLowerCase().endsWith(".pdf"));
    const hasImg = files.some((f) =>
      /\.(png|jpg|jpeg)$/.test(f.name.toLowerCase())
    );
    if (hasPdf && hasImg) return `Analyze these ${count} files (PDFs + images)`;
    if (hasPdf) return `Analyze these ${count} PDFs`;
    if (hasImg) return `Analyze these ${count} images`;
    return `Analyze these ${count} documents`;
  };

  /* ===========================================================
     CORE: Streaming POST (multipart) and incremental UI update
     - file: single file (legacy)
     - files: multiple files (one request)
     =========================================================== */
  const sendMessageAndStream = useCallback(
    async ({ text, file = null, files = null, logo = null }) => {
      const formData = new FormData();
      formData.append("message", text);
      formData.append("chat_id", id || "");

      // ---- SINGLE vs MULTI handling ----
      if (Array.isArray(files) && files.length > 0) {
        if (files.length === 1) {
          formData.append("files", files[0]); // single
        } else {
          // multiple: append with the SAME key 'files'
          files.forEach((f) => formData.append("files", f));
        }
      } else if (file) {
        formData.append("files", file); // legacy single
      }

      if (logo) formData.append("logo", logo);

      const storedFileId = localStorage.getItem("responseFileID");
      if (storedFileId) formData.append("file_id", storedFileId);

      const token = getToken();
      const response = await fetch(AI_CHAT, {
        method: "POST",
        headers: token ? { Authorization: `Bearer ${token}` } : undefined,
        body: formData,
      });

      if (!response.ok) {
        let detail = `HTTP ${response.status}: ${response.statusText}`;
        try {
          const j = await response.json();
          if (j?.detail) detail = j.detail;
        } catch {
          /* ignore */
        }
        throw new Error(detail);
      }

      const assistantLocalId = `ai_${Date.now()}`;
      setIqChat((prev) => [
        ...prev,
        {
          id: assistantLocalId,
          text: "",
          sender: "AI",
          time: nowHHMM(),
          streaming: true,
          canFeedback: false,
        },
      ]);
      setIsStreaming(true);

      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      let buffer = "";
      let finalMeta = null;

      const applyText = (chunk) => {
        if (!chunk) return;
        setIqChat((prev) =>
          prev.map((m) =>
            m.id === assistantLocalId
              ? { ...m, text: (m.text || "") + chunk }
              : m
          )
        );
      };

      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() || "";

          for (let raw of lines) {
            const line = raw.trim();
            if (!line) continue;
            const payload = line.startsWith("data:")
              ? line.slice(5).trim()
              : line;

            try {
              const json = JSON.parse(payload);
              if (typeof json.chunk === "string") applyText(json.chunk);
              if (json.done === true) {
                finalMeta = json;
              }
            } catch {
              applyText(payload);
            }
          }
        }

        if (buffer.trim()) {
          const payload = buffer.replace(/^data:\s*/i, "").trim();
          try {
            const json = JSON.parse(payload);
            if (typeof json.chunk === "string") applyText(json.chunk);
            if (json.done === true) finalMeta = json;
          } catch {
            applyText(payload);
          }
        }
      } finally {
        setIqChat((prev) =>
          prev.map((m) =>
            m.id === assistantLocalId
              ? { ...m, streaming: false, canFeedback: true }
              : m
          )
        );
        setIsStreaming(false);
      }

      // update chat id and navigate
      if (finalMeta?.metadata?.chat_id) {
        dispatch(
          upsertChat({
            chat_id: finalMeta.metadata?.chat_id,
            name: finalMeta?.metadata?.chat_name || "New chat",
          })
        );
        if (!id || id !== finalMeta?.metadata?.chat_id)
          navigate(`/chat/${finalMeta?.metadata?.chat_id}`);
      }

      // store file_id
      if (finalMeta?.metadata?.file_id) {
        localStorage.setItem(
          "responseFileID",
          String(finalMeta?.metadata?.file_id)
        );
      }

      // content blocks
      if (
        finalMeta?.metadata?.estimates?.length > 0 &&
        !finalMeta?.pdf_content
      ) {
        setIqChat((prev) => [
          ...prev,
          {
            message_id: finalMeta?.message_id || null,
            feedback: finalMeta?.feedback || "",
            text: "",
            sender: "AI",
            time: nowHHMM(),
            showContent: "manual",
            component: (
              <GenericEstimate data={finalMeta?.metadata?.estimates[0]} />
            ),
            fullView: true,
            streaming: false,
            canFeedback: true,
          },
        ]);
      }
      // if (finalMeta?.metadata?.estimates?.length > 0 && !finalMeta?.pdf_content) {
      //   setIqChat((prev) => [
      //     ...prev,
      //     {
      //       message_id: finalMeta?.message_id || null,
      //       feedback: finalMeta?.feedback || "",
      //       text: "",
      //       sender: "AI",
      //       time: nowHHMM(),
      //       showContent: "manual",
      //       component: <GenericEstimate data={finalMeta?.metadata?.estimates[0]} />,
      //       fullView: true,
      //       streaming: false,
      //       canFeedback: true,
      //     },
      //   ]);
      // }
      if (
        finalMeta?.metadata?.step === "Step 5.6 - PDF Export" &&
        finalMeta?.metadata?.downloadURL
      ) {
        setIqChat((prev) => [
          ...prev,
          {
            message_id: finalMeta?.message_id || null,
            feedback: finalMeta?.feedback || "",
            text: "",
            sender: "AI",
            time: nowHHMM(),
            showContent: "manual",
            component: <PdfViewer responseData={finalMeta?.metadata} />,
            streaming: false,
            canFeedback: true,
          },
        ]);
      }
      if (
        Array.isArray(finalMeta?.uploaded_files) &&
        finalMeta.uploaded_files.length > 0 &&
        (finalMeta?.metadata?.estimates?.length || 0) === 0
      ) {
        finalMeta.uploaded_files.forEach((file) => {
          if (!file?.parsed_content) return;
          setIqChat((prev) => [
            ...prev,
            {
              message_id: finalMeta?.message_id || null,
              feedback: finalMeta?.feedback || "",
              text: "",
              sender: "AI",
              time: nowHHMM(),
              showContent: "parsed",
              component: (
                <InitialParseData
                  responseData={file.parsed_content}
                  fileName={file.filename}
                />
              ),
              fullView: true,
              streaming: false,
              canFeedback: true,
            },
          ]);
        });
      }
      // if (finalMeta?.uploaded_files[0]?.parsed_content && (finalMeta?.metadata?.estimates?.length || 0) === 0) {
      //   setIqChat((prev) => [
      //     ...prev,
      //     {
      //       message_id: finalMeta?.message_id || null,
      //       feedback: finalMeta?.feedback || "",
      //       text: "",
      //       sender: "AI",
      //       time: nowHHMM(),
      //       showContent: "parsed",
      //       component: (
      //         <InitialParseData responseData={finalMeta?.uploaded_files[0]?.parsed_content} fileName={finalMeta?.uploaded_files[0]?.filename} />
      //       ),
      //       fullView: true,
      //       streaming: false,
      //       canFeedback: true,
      //     },
      //   ]);
      // }
      console.log("finalMeta", finalMeta);
      if (finalMeta?.metadata?.step === "PDF Export Pending - Logo Upload") {
        setIqChat((prev) => [
          ...prev,
          {
            message_id: finalMeta?.message_id || null,
            feedback: finalMeta?.feedback || "",
            text: "",
            sender: "AI",
            time: nowHHMM(),
            showContent: "manual",
            component: (
              <LogoUploadCard
                onSkip={async () => {
                  setIqChat((p) => [
                    ...p,
                    {
                      message_id: null,
                      feedback: "",
                      text: "Skip Logo",
                      sender: "User",
                      time: nowHHMM(),
                      showContent: "automatic",
                    },
                  ]);
                  await sendMessageAndStream({ text: "Skip Logo" });
                }}
                onUpload={async (logoFile, dataUrl) => {
                  setIqChat((p) => [
                    ...p,
                    {
                      message_id: null,
                      feedback: "",
                      text: `${logoFile?.name || "logo.png"}`,
                      sender: "User",
                      time: nowHHMM(),
                      showContent: "custom",
                      component: <ImagePreview src={dataUrl} />,
                      fullView: false,
                    },
                  ]);
                  await sendMessageAndStream({
                    text: "Export PDF",
                    logo: logoFile,
                  });
                }}
              />
            ),
            streaming: false,
            canFeedback: true,
          },
        ]);
      }
      return finalMeta;
    },
    [id, dispatch, navigate]
  );

  const handleSend = async () => {
    const text = message.trim();
    if (!text || isStreaming) return;
    setMessage("");
    pushUserBubble(text);
    try {
      await sendMessageAndStream({ text });
    } catch (err) {
      console.error("Streaming error:", err);
      toast.error(
        typeof err?.message === "string" ? err.message : "Streaming failed."
      );
    } finally {
      setIsStreaming(false);
    }
  };

  const handleQuickAction = async (text) => {
    if (isStreaming) return;
    pushUserBubble(text);
    try {
      await sendMessageAndStream({ text });
    } catch (err) {
      console.error(err);
      toast.error("Failed to process quick action.");
    } finally {
      setIsStreaming(false);
    }
  };

  /* -------------------- file upload (legacy single PDF) -------------------- */
  const handlePlusClick = () => setShowUpload(true);

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (file.type !== "application/pdf") {
      alert("Only PDF files are allowed!");
      return;
    }
    setUploadedFile(file);
    pushUserBubble(`📄 ${file.name}`);
    try {
      await sendMessageAndStream({ text: "Analyze this PDF", file });
    } catch (err) {
      console.error(err);
      toast.error("File processing failed.");
    } finally {
      setIsStreaming(false);
    }
  };

  // NEW: modal batch upload handler — one request for multiple
  const ALLOWED_EXT = [".pdf", ".doc", ".docx", ".png", ".jpg", ".jpeg"];
  const MAX_MB = 80;

  const handleModalUpload = async (selectedFiles) => {
    if (!Array.isArray(selectedFiles) || selectedFiles.length === 0) {
      setShowUpload(false);
      return;
    }

    // validate & keep good ones
    const valid = [];
    for (const file of selectedFiles) {
      const okExt = ALLOWED_EXT.some((ext) =>
        file.name.toLowerCase().endsWith(ext)
      );
      const okSize = file.size <= MAX_MB * 1024 * 1024;
      if (!okExt || !okSize) {
        toast.error(`"${file.name}" failed validation.`);
      } else {
        valid.push(file);
      }
    }

    if (valid.length === 0) {
      setShowUpload(false);
      return;
    }

    // Single vs multiple bubble + single request
    if (valid.length === 1) {
      const f = valid[0];
      pushUserBubble(`📎 ${f.name}`);
    } else {
      const names = valid
        .slice(0, 4)
        .map((f) => f.name)
        .join(", ");
      const more = valid.length > 4 ? ` +${valid.length - 4} more` : "";
      pushUserBubble(`📎 ${valid.length} files attached: ${names}${more}`);
    }

    const prompt = getPromptForFiles(valid);

    try {
      await sendMessageAndStream({ text: prompt, files: valid }); // <<< ONE request
    } catch (err) {
      console.error(err);
      toast.error("Failed to upload files");
    } finally {
      setIsStreaming(false);
      setShowUpload(false);
    }
  };

  /* -------------------- Chat History ---------------------- */
  const mapChatHistory = (data) => {
    const messages = [];
    data.forEach((item) => {
      const time = new Date(item.timestamp).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });

      if (item?.file_id !== null && item?.file_id !== undefined) {
        setResponseFileID(item?.file_id);
        localStorage.setItem("responseFileID", String(item?.file_id));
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
          streaming: false,
          canFeedback: false,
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
          streaming: false,
          canFeedback: true,
        });
      }

      if (item.complete_response_data?.parsed_content?.files?.length > 0 && item.complete_response_data?.estimates?.length == 0) {
        item.complete_response_data?.parsed_content?.files.map((data) => {
          messages.push({
            message_id: item.message_id,
            feedback: item.feedback_type || "",
            text: "",
            sender: "AI",
            time,
            showContent: "parsed",
            component: <InitialParseData responseData={data?.parsed_content}  fileName = {data?.filename} />,
            fullView: true,
            streaming: false,
            canFeedback: true,
          });
        });
      }

      if (item.complete_response_data?.estimates?.length > 0) {
        messages.push({
          message_id: item.message_id,
          feedback: item.feedback_type || "",
          text: "",
          sender: "AI",
          time,
          showContent: "Estimate",
          component: (
            <GenericEstimate data={item.complete_response_data.estimates[0]} />
          ),
          fullView: true,
          streaming: false,
          canFeedback: true,
        });
      }

      if (
        item.complete_response_data?.step === "Step 5.6 - PDF Export" &&
        item.complete_response_data?.download_url
      ) {
        messages.push({
          message_id: item.message_id,
          feedback: item.feedback_type || "",
          text: "",
          sender: "AI",
          time,
          showContent: "manual",
          component: <PdfViewer responseData={item.complete_response_data} />,
          streaming: false,
          canFeedback: true,
        });
      }
    });
    return messages;
  };

  const chatHistory = async () => {
    setIqChat([]);
    setHistoryLoading(true);
    try {
      const response = await httpRequest.get(CHAT_HISTORY(id));
      const messages = mapChatHistory(response?.data?.complete_responses || []);
      setIqChat(messages);
    } catch (error) {
      console.error(
        "Error fetching chat history:",
        error?.response?.data || error
      );
    }
    finally {
      setHistoryLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      if (iqChat.length === 0) chatHistory();
    } else {
      setIqChat([]);
    }
  }, [id]);

  return (
    <div>
      <div className="flex h-[calc(100dvh-90px)] flex-col items-center justify-between scrollbar-hide">
        {/* Chat area */}
        <div className="scrollbar-hide h-[calc(100dvh-170px)] w-full max-w-3xl overflow-auto p-1 sm:p-3 space-y-3">
          {iqChat.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-4">
              <div className="typewriter">
                <p className="typing-text text-center text-2xl font-bold text-black dark:text-white md:text-4xl">
                  Welcome to the ConstructIQ.
                </p>
                {/* <p className="mt-2 text-center text-md font-semibold dark:text-white/50">
                  How may I assist you today with your construction needs?
                </p> */}
                {
                  historyLoading ? (
                    <div className="flex items-center flex-col justify-center gap-2">
                      <p className="mt-2 w-full text-center text-md font-semibold dark:text-white/50">Please hold on loading your chat history</p>
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 dark:border-white"></div>
                    </div>
                  ):
                  (
                    <p className="mt-2 text-center text-md font-semibold dark:text-white/50">
                  How may I assist you today with your construction needs?
                </p>
                  )

                }
              </div>
            </div>
          ) : (
            <>
              {iqChat.map((msg, index) => (
                <ChatComponent
                  key={msg.id || msg.message_id || index}
                  message={msg}
                  onAction={handleQuickAction}
                />
              ))}
            </>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input area */}
        <div className="flex w-full max-w-3xl items-end gap-2 rounded-2xl border border-[#797979] bg-gray-100 px-2 py-2 shadow-[0_0_15px_0_rgba(255,255,255,0.20)] dark:bg-[#2C2C2C]">
          <button
            onClick={handlePlusClick}
            className="p-2 opacity-40 dark:text-white"
            aria-label="Attach file"
          >
            <FiPlus size={20} />
          </button>

          {/* Legacy hidden input (kept optional) */}
          <input
            type="file"
            accept="application/pdf"
            ref={fileInputRef}
            style={{ display: "none" }}
            onChange={handleFileChange}
          />

          <textarea
            ref={textareaRef}
            className="scrollbar-hide max-h-32 flex-1 resize-none bg-transparent py-2 text-sm text-black placeholder-gray-400 focus:outline-none dark:text-white"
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

      {/* NEW: Upload Modal */}
      <UploadModal
        open={showUpload}
        onClose={() => setShowUpload(false)}
        onUpload={handleModalUpload}
        maxSizeMB={80}
        accept={["application/pdf", ".doc", ".docx", ".png", ".jpg", ".jpeg"]}
      />
    </div>
  );
};

export default ChatInterface;
