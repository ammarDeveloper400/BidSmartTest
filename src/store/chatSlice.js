import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  chats: [],          // [{ chat_id, name }]
  activeChatId: null, // optional: track which chat is open
};

const findIndexById = (arr, chat_id) =>
  arr.findIndex((c) => c?.chat_id === chat_id);

const chatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {
    // Replace full list
    setChats(state, action) {
      state.chats = Array.isArray(action.payload) ? action.payload.map(({ chat_id, name }) => ({ chat_id, name })) : [];
    },

    // Add or update a single chat by chat_id
    upsertChat(state, action) {
  const { chat_id, name } = action.payload || {};
  if (!chat_id) return;

  const idx = findIndexById(state.chats, chat_id);

  // Always stamp with "now" when upserting
  const entry = {
    chat_id,
    name: name ?? "",
    updated_at: new Date().toISOString(), // <-- store ISO timestamp
  };

  if (idx === -1) {
    state.chats.push(entry);
  } else {
    state.chats[idx] = { ...state.chats[idx], ...entry };
  }
},

    // Add many chats (no replace)
    addChats(state, action) {
      const list = Array.isArray(action.payload) ? action.payload : [];
      list.forEach(({ chat_id, name }) => {
        if (!chat_id) return;
        const idx = findIndexById(state.chats, chat_id);
        const entry = { chat_id, name: name ?? "" };
        if (idx === -1) state.chats.push(entry);
        else state.chats[idx] = { ...state.chats[idx], ...entry };
      });
    },

    // Rename a chat by id
    renameChat(state, action) {
      const { chat_id, name } = action.payload || {};
      if (!chat_id) return;
      const idx = findIndexById(state.chats, chat_id);
      if (idx !== -1 && typeof name === "string") {
        state.chats[idx].name = name;
      }
    },

    // Remove by chat_id
    removeChatById(state, action) {
      const chat_id = action.payload;
      state.chats = state.chats.filter((c) => c.chat_id !== chat_id);
      if (state.activeChatId === chat_id) state.activeChatId = null;
    },

    // Optional: track active chat
    setActiveChatId(state, action) {
      state.activeChatId = action.payload ?? null;
    },

    clearChats(state) {
      state.chats = [];
      state.activeChatId = null;
    },
  },
});

export const {
  setChats,
  upsertChat,
  addChats,
  renameChat,
  removeChatById,
  setActiveChatId,
  clearChats,
} = chatSlice.actions;

export default chatSlice.reducer;

// Selectors
export const selectChats = (state) => state.chat.chats;
export const selectActiveChatId = (state) => state.chat.activeChatId;
export const selectChatById = (state, chat_id) =>
  state.chat.chats.find((c) => c.chat_id === chat_id);
