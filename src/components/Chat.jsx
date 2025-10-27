import React, { useState } from "react";
import ChatContainer from "../pages/ChatContainer";
import Sidebar from "../components/Sidebar";

const Chat = () => {
  const [activeChat, setActiveChat] = useState(null);

  const loadChats = () => JSON.parse(localStorage.getItem("chatHistory")) || [];

  const saveChat = (messages) => {
    const chats = loadChats();
    const chatId = activeChat?.id || Date.now().toString();
    const title = messages[0]?.text?.slice(0, 20) || "New Chat";

    const updatedChats = [
      ...chats.filter((c) => c.id !== chatId),
      { id: chatId, title, messages },
    ];

    localStorage.setItem("chatHistory", JSON.stringify(updatedChats));
    setActiveChat({ id: chatId, title, messages });
  };

  // Start a fresh chat
  const handleNewChat = () => {
    const newChat = { id: Date.now().toString(), title: "New Chat", messages: [] };
    setActiveChat(newChat);
  };

  const handleSelectChat = (chat) => {
    setActiveChat(chat);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white pt-20">
      <div className="flex items-center justify-center p-4 overflow-auto">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Main Chat Box */}
          <div className="h-[90vh] w-[80vw] bg-zinc-800 rounded-3xl p-4 overflow-hidden">
            <ChatContainer activeChat={activeChat} onSaveChat={saveChat} />
          </div>

          {/* Sidebar */}
          <div className="h-[90vh] w-[60vw] md:w-[240px]">
            <Sidebar
              onSelectChat={handleSelectChat}
              onNewChat={handleNewChat}
              activeChatId={activeChat?.id}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;
