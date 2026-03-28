"use client";

import React, { useState } from "react";
import { useChat } from "@ai-sdk/react";
import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import { Message, MessageContent } from "@/components/ai-elements/message";
import {
  PromptInput,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputToolbar,
} from "@/components/ai-elements/prompt-input";
import { Action, Actions } from "@/components/ai-elements/actions";
import { Response } from "@/components/ai-elements/response";
import { CopyIcon } from "lucide-react";
import {
  Source,
  Sources,
  SourcesContent,
  SourcesTrigger,
} from "@/components/ai-elements/sources";
import {
  Reasoning,
  ReasoningContent,
  ReasoningTrigger,
} from "@/components/ai-elements/reasoning";
import { Loader } from "@/components/ai-elements/loader";

export default function ChatAssistantPage() {
  const [input, setInput] = useState("");
  const { messages, sendMessage, status } = useChat();

  const handleSubmit = () => {
    if (!input.trim()) return;

    sendMessage({ text: input });
    setInput("");
  };

  return (
    <div className="max-w-4xl mx-auto p-6 h-screen flex flex-col">
      
      {/* Chat Area */}
      <Conversation className="flex-1">
        <ConversationContent>
          
          {messages.length === 0 && (
            <p className="text-center text-gray-500 mt-10">
              Start a conversation with AI...
            </p>
          )}

          {messages.map((message) => (
            <div key={message.id}>
              
              {/* Sources */}
              {message.role === "assistant" &&
                message.parts?.filter((p) => p.type === "source-url").length > 0 && (
                  <Sources>
                    <SourcesTrigger
                      count={
                        message.parts.filter((p) => p.type === "source-url").length
                      }
                    />
                    {message.parts
                      .filter((p) => p.type === "source-url")
                      .map((part, i) => (
                        <SourcesContent key={i}>
                          <Source href={part.url} title={part.url} />
                        </SourcesContent>
                      ))}
                  </Sources>
                )}

              {/* Messages */}
              {message.parts?.map((part, i) => {
                if (part.type === "text") {
                  return (
                    <React.Fragment key={i}>
                      <Message from={message.role}>
                        <MessageContent>
                          <Response>{part.text}</Response>
                        </MessageContent>
                      </Message>

                      {/* Copy Button */}
                      {message.role === "assistant" &&
                        message.id === messages.at(-1)?.id && (
                          <Actions className="mt-2">
                            <Action
                              onClick={() =>
                                navigator.clipboard.writeText(part.text)
                              }
                              label="Copy"
                            >
                              <CopyIcon className="size-3" />
                            </Action>
                          </Actions>
                        )}
                    </React.Fragment>
                  );
                }

                if (part.type === "reasoning") {
                  return (
                    <Reasoning
                      key={i}
                      isStreaming={
                        status === "streaming" &&
                        message.id === messages.at(-1)?.id
                      }
                    >
                      <ReasoningTrigger />
                      <ReasoningContent>{part.text}</ReasoningContent>
                    </Reasoning>
                  );
                }

                return null;
              })}
            </div>
          ))}

          {/* Loader */}
          {status === "submitted" && <Loader />}
        </ConversationContent>

        <ConversationScrollButton />
      </Conversation>

      {/* Input Box */}
      <PromptInput onSubmit={handleSubmit} className="mt-4">
        <PromptInputTextarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <PromptInputToolbar>
          <PromptInputSubmit disabled={!input} status={status} />
        </PromptInputToolbar>
      </PromptInput>
    </div>
  );
}