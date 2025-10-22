import React, { useState } from "react";

export default function SSE() {
  // Example hardcoded token and chatId for demo
  const [token] = useState("eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoiMTdkMjYwMjgtYmUzYy00NWU0LThmMTUtYTkyYTM4ZDMzYzllIiwiZW1haWwiOiJpcWRlbW9AeW9wbWFpbC5jb20iLCJyb2xlIjoidXNlciIsInNlc3Npb25faWQiOiI3NTk0ZTgyOC01NjgwLTRhMzEtYmJhMC1hNDhiODJiNjE4MjIiLCJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzYwMTYwODA0fQ.X8fxnEqcYrFLvPahr6JPvhf4Ec6F63dx1AxIjJs0kts");
  const [chatId] = useState("12345");
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);

  // Send message and handle streaming response
  const handleSend = async () => {
    const userMessage = input.trim();
    if (!userMessage || isStreaming) return;

    setInput("");

    // Add user's message immediately
    setMessages((prev) => [
      ...prev,
      { id: Date.now(), role: "user", text: userMessage },
    ]);

    // Add assistant placeholder for streaming
    const assistantId = Date.now() + "_assistant";
    setMessages((prev) => [
      ...prev,
      { id: assistantId, role: "assistant", text: "" },
    ]);

    setIsStreaming(true);

    try {
      await sendMessageAndStream(chatId, userMessage, token, (chunk) => {
        // Append streamed chunk to assistant message
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId ? { ...m, text: m.text + chunk } : m
          )
        );
      });
    } catch (error) {
      console.error("Streaming error:", error);
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantId
            ? { ...m, text: "[Error receiving response]" }
            : m
        )
      );
    } finally {
      setIsStreaming(false);
    }
  };

  // Main chat UI
  return (
    <div className="max-w-2xl mx-auto mt-10 p-6 border rounded-lg shadow-lg bg-white">
      <h1 className="text-2xl font-bold mb-4 text-center text-blue-700">
        Construction AI Chat
      </h1>

      {/* Message list */}
      <div className="h-[400px] overflow-y-auto mb-4 border p-3 rounded-md bg-gray-50">
        {messages.length === 0 && (
          <p className="text-gray-400 text-center mt-20">
            Start a conversation...
          </p>
        )}
        {messages.map((m) => (
          <div
            key={m.id}
            className={`my-2 p-2 rounded-lg whitespace-pre-wrap ${
              m.role === "user"
                ? "bg-blue-100 text-right"
                : "bg-green-100 text-left"
            }`}
          >
            {m.text}
          </div>
        ))}
      </div>

      {/* Input box */}
      <div className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder="Type your message..."
          disabled={isStreaming}
          className="flex-1 border rounded-lg p-2"
        />
        <button
          onClick={handleSend}
          disabled={isStreaming}
          className={`px-4 py-2 rounded-lg text-white ${
            isStreaming ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {isStreaming ? "Streaming..." : "Send"}
        </button>
      </div>
    </div>
  );
}

/**
 * Handles sending message and reading streamed response
 */
async function sendMessageAndStream(chatId, message, token, onStreamChunk) {
  // Build FormData (API expects multipart/form-data)
  const formData = new FormData();
  formData.append("chatId", chatId);
  formData.append("message", message);

  // POST request with Bearer token
  const response = await fetch(
    "https://api.constructiq.tech/valuecore/api/v1/construction-ai/chat",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    }
  );

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
  }

  // Stream reading logic
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let partial = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    partial += decoder.decode(value, { stream: true });

    // Split by newline if backend sends "data: ..."
    const lines = partial.split("\n");
    partial = lines.pop() || "";

    for (const line of lines) {
      if (!line.trim()) continue;

      try {
        // Handle SSE-style data
        const clean = line.replace(/^data:\s*/, "");
        const json = JSON.parse(clean);
        if (json.chunk) {
          onStreamChunk(json.chunk);
        }
      } catch {
        // Handle plain text chunks
        onStreamChunk(line);
      }
    }
  }
}














