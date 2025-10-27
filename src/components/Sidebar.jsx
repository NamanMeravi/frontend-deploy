import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
const Sidebar = ({ onSelectChat, onNewChat, activeChatId }) => {
  const [chats, setChats] = useState([]);

  // Load chat history
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("chatHistory")) || [];
    setChats(saved);
  }, []);

  // Refresh chats when localStorage changes
  const refreshChats = () => {
    const saved = JSON.parse(localStorage.getItem("chatHistory")) || [];
    setChats(saved);
  };

  // Delete all chat history
  const handleDeleteAll = () => {
    if (window.confirm("Are you sure you want to delete all chats?")) {
      localStorage.removeItem("chatHistory");
      toast.success("All chats deleted successfully");
      setChats([]);
      onNewChat(); // also start a fresh chat
    }
  };

  // Handle new chat click
  const handleNewChat = () => {
    onNewChat(); // trigger Chat.jsx handler
    refreshChats(); // refresh sidebar list
  };

  return (
    <div className="flex flex-col h-full bg-zinc-900 rounded-2xl shadow-inner border border-zinc-800">
      {/* Header */}
      <div className="flex items-center justify-between p-3 border-b border-zinc-800">
        <h2 className="text-sm font-semibold text-indigo-400">Chat History</h2>
        <button
          onClick={handleNewChat}
          className="text-xs bg-indigo-600 hover:bg-indigo-700 px-2 py-1 rounded-md"
        >
          + New
        </button>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto">
        {chats.length === 0 ? (
          <p className="text-gray-400 text-sm p-4">No chats yet.</p>
        ) : (
          chats
            .slice()
            .reverse() // latest first
            .map((chat) => (
              <div
                key={chat.id}
                onClick={() => onSelectChat(chat)}
                className={`p-3 cursor-pointer text-sm border-b border-zinc-800 hover:bg-zinc-800 ${
                  activeChatId === chat.id
                    ? "bg-zinc-800 text-indigo-400"
                    : "text-gray-300"
                }`}
              >
                {chat.title || "Untitled Chat"}
              </div>
            ))
        )}
      </div>

      {/* Footer with Delete Button */}
      <div className="p-3 border-t border-zinc-800">
        <button
          onClick={handleDeleteAll}
          className="w-full bg-red-600 hover:bg-red-700 text-white text-sm py-2 rounded-md"
        >
          Delete All Chats
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
