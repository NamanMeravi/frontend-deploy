import React, { useState, useEffect } from "react";

const ChatContainer = ({ activeChat, onSaveChat }) => {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);

  // Whenever the active chat changes → load its messages (or empty array)
  useEffect(() => {
    setMessages(activeChat?.messages || []);
    setInput("");
  }, [activeChat]);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!input.trim()) return;

    const newMessages = [...messages, { text: input, sender: "user" }];
    setMessages(newMessages);
    setInput("");

    try {
      const res = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=" +
          import.meta.env.VITE_GEMINI_API_KEY,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: input }] }],
          }),
        }
      );

      const data = await res.json();
      const reply =
        data?.candidates?.[0]?.content?.parts?.[0]?.text ||
        "Sorry, no reply from Gemini.";

      const updated = [...newMessages, { text: reply, sender: "ai" }];
      setMessages(updated);

      // Save chat session to localStorage
      onSaveChat(updated);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { text: "Error: " + err.message, sender: "ai" },
      ]);
    }
  }

  return (
    <div className="flex flex-col w-full h-full bg-zinc-900 rounded-2xl shadow-md">
      {/* Messages */}
      <div className="flex-1 overflow-auto p-4 space-y-3">
        {messages.length === 0 && (
          <p className="text-gray-400 text-center text-sm italic mt-4">
            Start a new chat...
          </p>
        )}
        {messages.map((m, i) => (
          <div
            key={i}
            className={`flex ${
              m.sender === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`max-w-[70%] px-4 py-2 rounded-2xl text-sm break-words ${
                m.sender === "user"
                  ? "bg-indigo-600 text-white rounded-br-none"
                  : "bg-gray-700 text-gray-100 rounded-bl-none"
              }`}
            >
              {m.text}
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <form
        onSubmit={handleSubmit}
        className="flex gap-2 p-4 border-t border-gray-800"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
          className="flex-1 border-none rounded-full px-4 py-2 text-sm text-white bg-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <button
          type="submit"
          className="px-5 py-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700"
        >
          Send
        </button>
      </form>
    </div>
  );
};

export default ChatContainer;
