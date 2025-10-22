/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
import React, { useMemo, useState, useEffect, useRef } from "react";
import Button from "../UI/button/Button";
import clipboardIcon from "/icons/clipboard-pen.svg";
import { CiMenuKebab, CiSearch } from "react-icons/ci";
import Input from "../UI/Input/InputField";
import { LuClipboardList } from "react-icons/lu";
import { HiOutlineBadgeCheck } from "react-icons/hi";
import { useNavigate, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import { removeChatById, renameChat } from "../../store/chatSlice";
import { DELETE_CHAT, Rename_Chat } from "../../constant";
import { toast } from "react-toastify";
import httpRequest from "../../axios";

/** --- tiny util: debounce --- */
function useDebouncedValue(value, delay = 200) {
  const [v, setV] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setV(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return v;
}

const SideBar = ({
  isOpen,
  onClose,
  onRenameChat = () => {},
  onDeleteChat = () => {},
}) => {
  const navigate = useNavigate();
  const { id: routeChatId } = useParams();
  const chats = useSelector((state) => state.chat.chats) || [];
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebouncedValue(query, 180);

  // kebab dropdown & inline rename state
  const [openMenuFor, setOpenMenuFor] = useState(null); // chat_id | null
  const [editingId, setEditingId] = useState(null); // chat_id | null
  const [editValue, setEditValue] = useState("");
  const dispatch = useDispatch();

  // delete confirm modal
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // focus refs for a11y
  const deleteCancelBtnRef = useRef(null);

  // ---- outside click handling for menus (per-item "island") ---------------
  useEffect(() => {
    const onDocClick = (e) => {
      if (!openMenuFor) return;
      const island = e.target.closest("[data-menu-root]");
      if (island && String(island.dataset.chatid) === String(openMenuFor)) {
        return; // click inside the open menu island
      }
      setOpenMenuFor(null);
    };
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, [openMenuFor]);

  // Close menu or dialog on Esc
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        if (confirmDeleteId) setConfirmDeleteId(null);
        else if (openMenuFor) setOpenMenuFor(null);
        else if (editingId) {
          setEditingId(null);
          setEditValue("");
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [confirmDeleteId, openMenuFor, editingId]);

  // Focus the cancel button when the delete dialog opens
  useEffect(() => {
    if (confirmDeleteId && deleteCancelBtnRef.current) {
      deleteCancelBtnRef.current.focus();
    }
  }, [confirmDeleteId]);

  // ---- helpers -------------------------------------------------------------
  const parseDate = (d) => {
    if (!d) return null;
    const t = typeof d === "number" ? d : Date.parse(d);
    return Number.isFinite(t) ? new Date(t) : null;
  };

  const lastActivityOf = (chat) =>
    parseDate(chat.updated_at || chat.last_message_at || chat.created_at);

  const isToday = (dt) => {
    if (!dt) return false;
    const now = new Date();
    return (
      dt.getFullYear() === now.getFullYear() &&
      dt.getMonth() === now.getMonth() &&
      dt.getDate() === now.getDate()
    );
  };

  const isYesterday = (dt) => {
    if (!dt) return false;
    const y = new Date();
    y.setDate(y.getDate() - 1);
    return (
      dt.getFullYear() === y.getFullYear() &&
      dt.getMonth() === y.getMonth() &&
      dt.getDate() === y.getDate()
    );
  };

  const isWithinLast7Days = (dt) => {
    if (!dt) return false;
    const now = new Date();
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(now.getDate() - 7);
    return dt >= sevenDaysAgo && !isToday(dt) && !isYesterday(dt);
  };

  const matchesQuery = (chat, q) => {
    if (!q) return true;
    const hay = `${chat.name || ""} ${chat.chat_id || ""}`.toLowerCase().trim();
    return hay.includes(q.toLowerCase().trim());
  };

  // ---- sort, filter, group -------------------------------------------------
  const grouped = useMemo(() => {
    const sorted = [...chats]
      .map((c) => ({ ...c, _lastAt: lastActivityOf(c) }))
      .sort((a, b) => {
        const ta = a._lastAt ? a._lastAt.getTime() : 0;
        const tb = b._lastAt ? b._lastAt.getTime() : 0;
        return tb - ta;
      })
      .filter((c) => matchesQuery(c, debouncedQuery));

    const buckets = {
      Today: [],
      Yesterday: [],
      "Last 7 days": [],
      Older: [],
    };

    for (const c of sorted) {
      const dt = c._lastAt;
      if (isToday(dt)) buckets["Today"].push(c);
      else if (isYesterday(dt)) buckets["Yesterday"].push(c);
      else if (isWithinLast7Days(dt)) buckets["Last 7 days"].push(c);
      else buckets["Older"].push(c);
    }
    return buckets;
  }, [chats, debouncedQuery]);

  const sectionOrder = ["Today", "Yesterday", "Last 7 days", "Older"];

  // ------------------ Rename API Call ------------------------

  const RenameChatAPI = async (chat_id, newName) => {
    try {
      const payload = {
        chat_id, // must match your backend expectation
        new_name: newName, // use new_name, not just name
      };

      const res = await httpRequest.put(Rename_Chat(chat_id), payload);
      return res?.data;
    } catch (err) {
      const msg =
        err?.response?.data?.detail ||
        err?.response?.data?.message ||
        err?.message ||
        "Failed to rename chat";
      throw new Error(msg);
    }
  };

  // ---- rename & delete logic ----------------------------------------------
  const startRename = (chat) => {
    setEditingId(chat.chat_id);
    setEditValue(chat.name || "Untitled Chat");
    setOpenMenuFor(null);
  };

  const saveRename = async () => {
    const id = editingId;
    const newName = (editValue || "").trim();
    if (!id || !newName) {
      setEditingId(null);
      setEditValue("");
      return;
    }

    try {
      await RenameChatAPI(id, newName); // calls PUT with { chat_id, new_name }

      // update Redux
      dispatch(renameChat({ chat_id: id, name: newName }));
      toast.success("Chat renamed.");
    } catch (e) {
      toast.error(e?.message || "Failed to rename chat.");
      console.error("Rename error:", e);
    } finally {
      setEditingId(null);
      setEditValue("");
    }
  };

  const cancelRename = () => {
    setEditingId(null);
    setEditValue("");
  };

  // -------------------- Delete API Call ------------------------

  // SideBar.jsx (replace your DeleteChatAPI with this)
  const DeleteChatAPI = async (chat_id) => {
    try {
      const res = await httpRequest.delete(DELETE_CHAT(chat_id), {
        validateStatus: (s) => (s >= 200 && s < 300) || s === 204,
        
      });
      localStorage.removeItem('responseFileID');
      return res?.data ?? { ok: true };
    } catch (err) {
      const status = err?.response?.status;
      const serverMsg =
        err?.response?.data?.detail ||
        err?.response?.data?.message ||
        err?.message ||
        "Failed to delete chat";

      // Some servers require a JSON body on DELETE even with :id in path
      if (status && status >= 400 && status < 500) {
        try {
          const res2 = await httpRequest.delete(DELETE_CHAT(chat_id), {
            data: { chat_id },
            validateStatus: (s) => (s >= 200 && s < 300) || s === 204,
          });
          return res2?.data ?? { ok: true };
        } catch (err2) {
          const serverMsg2 =
            err2?.response?.data?.detail ||
            err2?.response?.data?.message ||
            serverMsg;
          throw new Error(serverMsg2);
        }
      }

      throw new Error(serverMsg);
    }
  };

  const askDelete = (chat) => {
    setOpenMenuFor(null);
    setConfirmDeleteId(chat.chat_id);
  };

  const confirmDelete = async () => {
    if (!confirmDeleteId || deleting) return;
    setDeleting(true);
    try {
      await DeleteChatAPI(confirmDeleteId);
      if (typeof onDeleteChat === "function") {
        await Promise.resolve(onDeleteChat(confirmDeleteId));
      }
      dispatch(removeChatById(confirmDeleteId));
      if (String(routeChatId) === String(confirmDeleteId)) navigate("/chat");
      toast.success("Chat deleted successfully.");
    } catch (e) {
      toast.error(e?.message || "Failed to delete the chat.");
      console.error("Error deleting chat:", e);
    } finally {
      setDeleting(false);
      setConfirmDeleteId(null);
    }
  };


  const NewEstimate = () => {
    localStorage.removeItem('responseFileID');
    navigate('/chat');
  }

  const tabChange = (URL) => {
    window.location.href = URL;
  }
  // ---- per-section renderer ----------------------------------------------
  const renderSection = (title, items) => {
    if (!items.length) return null;
    return (
      <div key={title} className="mb-3">
        <div className="px-2 py-1 text-[11px] uppercase tracking-[0.16em] dark:text-white/60">
          {title} <span className="opacity-50">({items.length})</span>
        </div>
        <div className="flex flex-col gap-2 mt-1">
          {items.map((chat) => {
            const selected =
              routeChatId && String(routeChatId) === String(chat.chat_id);
            const isEditing = editingId === chat.chat_id;
            const menuOpen = openMenuFor === chat.chat_id;

            return (
              <div
                key={chat.chat_id}
                onClick={() => !isEditing && tabChange(`/chat/${chat.chat_id}`)}
                className={[
                  "relative flex items-center justify-between cursor-pointer rounded-md px-3 py-2 transition-colors",
                  selected
                    ? "bg-[#5CA9FF] text-white"
                    : "hover:bg-[#5CA9FF] dark:hover:bg-[#5CA9FF]",
                ].join(" ")}
              >
                {/* left side: icon + name or input */}
                <div className="flex items-center gap-2 min-w-0">
                  <LuClipboardList
                    size={20}
                    className={selected ? "text-white" : "dark:text-white"}
                    aria-hidden="true"
                  />

                  {!isEditing ? (
                    <p
                      className={[
                        "text-[14px] truncate max-w-[160px]",
                        selected ? "text-white" : "dark:text-white",
                      ].join(" ")}
                      title={chat.name || "Untitled Chat"}
                    >
                      {chat.name || "Untitled Chat"}
                    </p>
                  ) : (
                    <input
                      autoFocus
                      value={editValue}
                      onChange={(e) => setEditValue(e.target.value)}
                      onBlur={saveRename}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") saveRename();
                        if (e.key === "Escape") cancelRename();
                      }}
                      className={[
                        "h-8 w-[170px] rounded-md px-2 text-[14px] outline-none",
                        selected ? "text-black" : "text-white bg-black/30",
                      ].join(" ")}
                      placeholder="Chat title"
                      aria-label="Edit chat title"
                    />
                  )}
                </div>

                {/* kebab + menu island */}
                <div
                  className="relative"
                  data-menu-root
                  data-chatid={chat.chat_id}
                  onMouseDown={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    onMouseDown={(e) => e.stopPropagation()}
                    onClick={(e) => {
                      e.stopPropagation();
                      setOpenMenuFor((prev) =>
                        prev === chat.chat_id ? null : chat.chat_id
                      );
                    }}
                    className="p-1 rounded hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/30"
                    aria-haspopup="menu"
                    aria-expanded={menuOpen}
                    aria-label="Chat actions"
                  >
                    <CiMenuKebab
                      size={20}
                      className={selected ? "text-white" : "dark:text-white/50"}
                    />
                  </button>

                  <AnimatePresence>
                    {menuOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.15 }}
                        role="menu"
                        className="absolute right-0 mt-2 w-40 rounded-md border bg-[#F3F4F6] border-white/10 dark:bg-[#0B0E13] p-2 shadow-lg z-[110]"
                        onMouseDown={(e) => e.stopPropagation()}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          onClick={() => startRename(chat)}
                          className="w-full text-left text-sm px-3 py-2 rounded dark:hover:bg-gray-700 hover:bg-gray-200 text-black dark:text-white"
                          role="menuitem"
                        >
                          Rename
                        </button>
                        <button
                          onClick={() => askDelete(chat)}
                          className="w-full text-left text-sm px-3 py-2 rounded dark:hover:bg-gray-700 hover:bg-gray-200 text-red-500"
                          role="menuitem"
                        >
                          Delete
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  // ---- render --------------------------------------------------------------
  return (
    <>
      {/* Overlay only on mobile */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black bg-opacity-40 z-40 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <motion.div
        initial={{ x: -280 }}
        animate={{ x: isOpen ? 0 : -280 }}
        transition={{ duration: 0.5 }}
        className="fixed top-0 bottom-0 left-0 h-full border-r border-[#797979] w-[280px] bg-[var(--background)] z-50 md:translate-x-0"
      >
        <div className="flex flex-col justify-between h-full">
          <div className="p-6">
            <div className="flex flex-col gap-4 pb-6">
              <Button
                onClick={NewEstimate}
                variant="secondary"
                size="sm"
                className="w-full"
                startIcon={
                  <img src={clipboardIcon} alt="Clipboard" className="size-5" />
                }
              >
                New estimate
              </Button>

              {/* Search */}
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="h-10 text-[14px]"
                placeholder="Search"
                startIcon={<CiSearch size={20} aria-hidden="true" />}
                aria-label="Search chats"
              />
            </div>

            <div className="overflow-auto scrollbar-hide h-[calc(100dvh-300px)]">
              {sectionOrder.map((sec) => renderSection(sec, grouped[sec]))}

              {!grouped["Today"].length &&
                !grouped["Yesterday"].length &&
                !grouped["Last 7 days"].length &&
                !grouped["Older"].length && (
                  <div className="text-sm text-black/60 text-center dark:text-white/60 px-2 py-4">
                    No chats found
                    {debouncedQuery ? ` for “${debouncedQuery}”` : ""}.
                  </div>
                )}
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center gap-3 border-t border-[#797979] p-5 mt-auto">
            <HiOutlineBadgeCheck size={29} color="#8F8F8F" aria-hidden="true" />
            <div className="flex flex-col gap-1">
              <p className="text-[12px] text-black dark:text-[#8F8F8F]">
                Free 7-day trial
              </p>
              <p className="text-[12px] text-black dark:text-white font-medium">
                3 of 5 active projects left
              </p>
              <div className="flex gap-1 mt-1" aria-hidden="true">
                <div className="h-2 w-8 rounded-sm bg-green-500"></div>
                <div className="h-2 w-8 rounded-sm bg-green-500"></div>
                <div className="h-2 w-8 rounded-sm bg-green-500"></div>
                <div className="h-2 w-8 rounded-sm bg-gray-700"></div>
                <div className="h-2 w-8 rounded-sm bg-gray-700"></div>
              </div>
              <button
                onClick={() => navigate("/plan")}
                className="text-[13px] text-[#5CA9FF] cursor-pointer mt-1 text-left"
              >
                Upgrade your plan
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Delete confirm modal */}
      <AnimatePresence>
        {confirmDeleteId && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-center h-screen justify-center backdrop-blur"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            aria-modal="true"
            role="dialog"
          >
            <motion.div
              className="w-full max-w-sm rounded-xl border border-white/10 dark:bg-[#0B0E13] bg-[#F3F4F6] p-5 shadow-lg dark:text-white"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onKeyDown={(e) => {
                if (e.key === "Enter") confirmDelete();
              }}
            >
              <h3 className="text-lg font-semibold">Delete chat?</h3>
              <p className="mt-1 text-sm dark:text-white/70">
                Are you sure you want to delete this chat? This action cannot be
                undone.
              </p>
              <div className="mt-5 flex items-center justify-end gap-2">
                <button
                  ref={deleteCancelBtnRef}
                  onClick={() => setConfirmDeleteId(null)}
                  className="h-9 rounded-md px-3 text-sm bg-white/10 hover:bg-white/15 focus:outline-none focus:ring-2 focus:ring-white/30"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmDelete}
                  disabled={deleting}
                  className="h-9 rounded-md px-3 text-sm bg-red-500 hover:bg-red-600 text-white disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {deleting ? "Deleting…" : "Delete"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default SideBar;
