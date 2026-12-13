"use client";

import { useState } from "react";
import { MessagePlus } from "@/components/icons";
import { ChatInput } from "./ChatInput";
import { ChatMessage } from "@/types";
import { UserMessage } from "./UserMessage";
import { AssistantMessage } from "./AssistantMessage";
import { fetchClient } from "@/lib/fetch-client";

export function Conversation() {
  const [historyMessages, setHistoryMessages] = useState<ChatMessage[]>([]);

  const handleSendMessage = async (message: string) => {
    const allMessages = [
      ...historyMessages,
      { role: "user", content: message },
    ];

    setHistoryMessages(allMessages);

    const resp = await fetchClient<{ reply: string }>({
      path: "/chat",
      method: "POST",
      body: { messages: allMessages },
    });

    if (resp.status === "error") {
      console.error(resp.message);
      return;
    }

    setHistoryMessages([
      ...allMessages,
      { role: "assistant", content: resp.data!.reply },
    ]);
  };

  return (
    <div className="flex flex-col gap-5 bg-surface rounded-lg py-4 px-2 min-h-[650px] border border-border-color mt-10">
      {historyMessages.length === 0 ? (
        <div className="grow text-center flex justify-center items-center gap-3 flex-col text-secondary font-semibold text-2xl mt-10">
          <MessagePlus width={50} height={50} stroke="#8995A8" />
          <p>Start a new conversation with a model.</p>
        </div>
      ) : (
        <div className="grow flex flex-col gap-2 max-h-[500px] overflow-y-auto scrollbar-thumb-gray scrollbar-thin scrollbar-gutter-stable">
          {historyMessages.map((message, index) =>
            message.role === "user" ? (
              <UserMessage key={index}>{message.content}</UserMessage>
            ) : (
              <AssistantMessage key={index}>{message.content}</AssistantMessage>
            ),
          )}
        </div>
      )}
      <ChatInput onSendMessage={handleSendMessage} />
    </div>
  );
}
