import { useState } from "react";

const Chat = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: "assistant",
      content:
        "Welcome to Team AI Chat. Ask anything about your uploaded files and links.",
    },
  ]);
  const [input, setInput] = useState("");

  const handleSend = (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    const newUserMessage = {
      id: Date.now(),
      role: "user",
      content: trimmed,
    };

    // In a real app, call backend here
    setMessages((prev) => [...prev, newUserMessage]);
    setInput("");

    // Fake response just for UI
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: "assistant",
          content:
            "This is a placeholder response. Your backend will generate a real answer based on the uploaded sources.",
        },
      ]);
    }, 400);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-5.5rem)] md:h-[calc(100vh-5.5rem)]">
      <section className="mb-4 space-y-1">
        <p className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-emerald-400/80 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/30">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          TEAM AI CHAT
        </p>
        <h1 className="text-xl md:text-2xl font-semibold text-slate-50">
          Chat with your project and docs
        </h1>
        <p className="text-sm text-slate-400">
          Ask questions, summarize docs, or brainstorm with the AI using the
          sources you uploaded on the Home page.
        </p>
      </section>

      <section className="flex-1 min-h-0 border border-slate-800 bg-slate-950/80 rounded-3xl flex flex-col overflow-hidden shadow-[0_0_40px_rgba(15,23,42,0.8)]">
        <div className="flex-1 overflow-y-auto px-4 md:px-6 py-4 space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${
                msg.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[80%] md:max-w-[70%] rounded-2xl px-3.5 py-2.5 text-sm md:text-[15px] leading-relaxed shadow-md transition-transform duration-150
                ${
                  msg.role === "user"
                    ? "bg-sky-500 text-slate-950 rounded-br-sm"
                    : "bg-slate-800 text-slate-100 border border-slate-700 rounded-bl-sm"
                }`}
              >
                {msg.content}
              </div>
            </div>
          ))}
        </div>

        <form
          onSubmit={handleSend}
          className="border-t border-slate-800 bg-slate-950/90 px-4 md:px-6 py-3"
        >
          <div className="max-w-3xl mx-auto flex items-end gap-2 md:gap-3">
            <textarea
              rows={1}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question about your files or link..."
              className="flex-1 resize-none rounded-2xl md:rounded-3xl border border-slate-700 bg-slate-900/80 px-3 md:px-4 py-2 md:py-2.5 text-sm md:text-[15px] text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-2xl md:rounded-3xl px-3.5 md:px-4 py-2 text-sm font-medium bg-sky-500 text-slate-950 hover:bg-sky-400 transition-all duration-200 shadow-lg shadow-sky-500/30 disabled:opacity-60 disabled:cursor-not-allowed"
              disabled={!input.trim()}
            >
              Go
            </button>
          </div>
        </form>
      </section>
    </div>  
  );
};

export default Chat;
