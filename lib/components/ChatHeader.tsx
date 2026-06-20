import React from "react";

type ChatHeaderProps = {
  onClear: () => void;
};

export default function ChatHeader({ onClear }: ChatHeaderProps) {
  return (
    <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-gray-200 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 flex items-center justify-center bg-indigo-100 rounded-full text-2xl">
          💬
        </div>
        <div>
          <h1 className="text-lg font-semibold text-gray-800">CampusCare</h1>
          <p className="text-sm text-gray-500">Your check-in buddy for mental wellness</p>
        </div>
      </div>
      <button
        onClick={onClear}
        className="text-sm text-gray-400 hover:text-gray-600 transition-colors px-2 py-1 rounded hover:bg-gray-100"
        title="Clear chat"
      >
        Clear chat
      </button>
    </div>
  );
}
