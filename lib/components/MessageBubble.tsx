import React from "react";
import { Message } from "@/lib/data";

type MessageBubbleProps = {
  message: Message;
};

export default function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div className="flex items-start gap-2 max-w-[75%]">
        {!isUser && (
          <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-indigo-100 rounded-full text-lg">
            🤖
          </div>
        )}
        <div
          className={`px-4 py-2 rounded-2xl whitespace-pre-wrap ${
            isUser
              ? "bg-indigo-500 text-white rounded-br-sm"
              : "bg-white border border-gray-200 text-gray-800 rounded-bl-sm shadow-sm"
          }`}
        >
          {message.content}
        </div>
        {isUser && (
          <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-indigo-100 rounded-full text-lg">
            🧑‍🎓
          </div>
        )}
      </div>
    </div>
  );
}
