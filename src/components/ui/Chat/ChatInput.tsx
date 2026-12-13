"use client";

import React, { useState, useRef } from "react";
import { ArrowUp } from "@/components/icons";

interface ChatInputProps {
  onSendMessage: (message: string) => Promise<void>;
}

export function ChatInput({ onSendMessage }: ChatInputProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const isEmpty = message.trim() === "";

  const sendMessage = () => {
    setIsLoading(true);
    onSendMessage(message.trim()).finally(() => setIsLoading(false));
  }

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isEmpty) return;
    sendMessage();
    setMessage("");
  };

  const handleChangeMessage = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setMessage(e.target.value);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (!isEmpty) {
        sendMessage();
        setMessage("");
      }
    } else if (e.key === "Enter" && e.shiftKey) {
      e.preventDefault();
      
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
    
      const newValue = message.substring(0, start) + "\n" + message.substring(end);
    
      setMessage(newValue);
      
      // Imperatively set the selection range to put cursor after the newline
      // We must wait for React to re-render before setting the selection range reliably,
      // but since we are inside the event handler, we update the ref directly
      // right after setting state, which often works well enough for cursor placement.

      // For immediate feedback, we simulate the change locally on the DOM element reference
      // before React updates the state, although this can conflict with controlled state.
      // The safest pattern is often: set state, then trust the new value, or use a callback for state update.

      // Since we are using controlled component, we rely on the state update.
      // To restore selection, we manually trigger the selection change on the DOM element:
      // Note: We must rely on the fact that textareaRef holds the correct instance.
      setTimeout(() => {
        if (textarea) {
            textarea.focus();
            // Set selection range right after the inserted newline character
            const newCursorPos = start + 1;
            textarea.setSelectionRange(newCursorPos, newCursorPos);
        }
      }, 0);
    }
  };

  return (
    <div className="p-4 bg-elevated-surface rounded-md border border-border-color transition-all duration-300">
      <form
        className="flex flex-col items-stretch gap-3"
        onSubmit={handleSubmit}
      >
        <textarea
          ref={textareaRef}
          rows={3}
          value={message}
          onChange={handleChangeMessage}
          onKeyDown={handleKeyDown}
          placeholder="Message your model... (Enter to send, Shift + Enter for new line)"
          className="grow resize-none p-3 min-h-20 text-sm bg-color-surface text-secondary focus:outline-none placeholder:text-gray transition-colors duration-200 scrollbar-thumb-gray scrollbar-thin scrollbar-gutter-stable"
          aria-label="Message input"
        />
        <button
          type="submit"
          disabled={isEmpty || isLoading}
          className={`p-2 text-sm flex justify-center items-center transition-all duration-200 rounded-lg self-end 
            ${
              !isEmpty
                ? "bg-blue-500 hover:bg-blue-500/80 text-white hover:cursor-pointer"
                : "bg-border-color text-gray cursor-not-allowed"
            }`}
        >
          Send
          <ArrowUp width={20} height={20} />
        </button>
      </form>
    </div>
  );
}

