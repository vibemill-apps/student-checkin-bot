import React from "react";

type ChatInputProps = {
  input: string;
  setInput: (val: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  suggestedPrompts: string[];
  onSuggestedChip: (text: string) => void;
  disabled: boolean;
};

export default function ChatInput({
  input,
  setInput,
  onSubmit,
  onKeyDown,
  suggestedPrompts,
  onSuggestedChip,
  disabled,
}: ChatInputProps) {
  return (
    <div className="border-t border-gray-200 bg-white px-4 py-3">
      {suggestedPrompts.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-3">
          {suggestedPrompts.slice(0, 4).map((prompt) => (
            <button
              key={prompt}
              onClick={() => onSuggestedChip(prompt)}
              disabled={disabled}
              className="text-xs bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full hover:bg-indigo-100 transition-colors disabled:opacity-50"
            >
              {prompt}
            </button>
          ))}
        </div>
      )}
      <form onSubmit={onSubmit} className="flex items-center gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder="Type your message..."
          disabled={disabled}
          className="flex-1 border border-gray-300 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent disabled:opacity-60"
        />
        <button
          type="submit"
          disabled={disabled || !input.trim()}
          className="bg-indigo-500 text-white rounded-full px-5 py-2 text-sm font-medium hover:bg-indigo-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Send
        </button>
      </form>
    </div>
  );
}
