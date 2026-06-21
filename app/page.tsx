"use client";

import { useState, useRef, useEffect, FormEvent, KeyboardEvent } from "react";
import { systemPrompt, starterMessages, suggestedPrompts, Message } from "@/lib/data";
import ChatHeader from "@/lib/components/ChatHeader";
import MessageBubble from "@/lib/components/MessageBubble";
import ChatInput from "@/lib/components/ChatInput";
import TypingIndicator from "@/lib/components/TypingIndicator";

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>(starterMessages);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMessage: Message = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 5),
      role: "user",
      content: trimmed,
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    try {
      const conversation = [
        { role: "system", content: systemPrompt },
        ...messages.map((m) => ({ role: m.role, content: m.content })),
        { role: "user", content: trimmed },
      ];

      const res = await fetch("https://api.llm7.io/v1/chat/completions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "gpt-3.5-turbo",
          messages: conversation,
        }),
      });

      if (!res.ok) throw new Error("API response not ok");

      const data = await res.json();
      const replyContent = data.choices?.[0]?.message?.content;
      if (!replyContent) throw new Error("Empty reply");

      const assistantMessage: Message = {
        id: Date.now().toString() + Math.random().toString(36).substr(2, 5),
        role: "assistant",
        content: replyContent,
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error("AI fetch error:", error);
      const fallbackMessage: Message = {
        id: Date.now().toString() + Math.random().toString(36).substr(2, 5),
        role: "assistant",
        content: "Sorry, something went wrong. Try again.",
      };
      setMessages((prev) => [...prev, fallbackMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const handleSuggestedChip = (text: string) => {
    sendMessage(text);
  };

  const handleClearChat = () => {
    setMessages(starterMessages);
  };

  return (
    <div className="flex flex-col h-screen bg-gradient-to-b from-sky-50 to-white">
      <ChatHeader onClear={handleClearChat} />

      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4 max-w-2xl mx-auto w-full">
        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} />
        ))}
        {isTyping && <TypingIndicator />}
        <div ref={messagesEndRef} />
      </div>

      <ChatInput
        input={input}
        setInput={setInput}
        onSubmit={handleSubmit}
        onKeyDown={handleKeyDown}
        suggestedPrompts={suggestedPrompts}
        onSuggestedChip={handleSuggestedChip}
        disabled={isTyping}
      />
    </div>
  );
}
// adjust
// tweak
