"use client";
import { useChat } from "@ai-sdk/react";
import { Button, Input } from "@heroui/react";
import { useEffect } from "react";
import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { tomorrow } from "react-syntax-highlighter/dist/esm/styles/prism";  // Code style

export const Chatbot = () => {
  const { messages, input, handleInputChange, handleSubmit } = useChat({
    id: "creation",
    api: "/api/chatbot",
  });
  useEffect(() => {
    console.log("Messages updated:", messages);
  }, [messages]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="flex flex-col h-full bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100">AI Assistant</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400">Ask me anything!</p>
      </div>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center space-y-2">
              <div className="text-4xl">💬</div>
              <p className="text-gray-500 dark:text-gray-400">Start a conversation</p>
            </div>
          </div>
        ) : (
          messages.map((message: any) => (
            <div
              key={message.id}
              className={`flex ${
                message.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[75%] px-5 py-3 rounded-2xl shadow-sm ${
                  message.role === "user"
                    ? "bg-blue-500 text-white rounded-br-md"
                    : "bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 border border-gray-200 dark:border-gray-700 rounded-bl-md"
                }`}
              >
                {message.parts.map((part: any) => {
                  if (part.type === "text") {
                    return (
                      <ReactMarkdown
                        key={message.id}
                        components={{
                          code({ node, inline, className, children, ...props }: any) {
                            const match = /language-(\w+)/.exec(className || "");
                            return !inline && match ? (
                              <SyntaxHighlighter
                                style={tomorrow}
                                language={match[1]}
                                PreTag="div"
                                {...props}
                              >
                                {String(children).replace(/\n$/, "")}
                              </SyntaxHighlighter>
                            ) : (
                              <code className="bg-gray-100 dark:bg-gray-700 px-1.5 py-0.5 rounded text-sm" {...props}>
                                {children}
                              </code>
                            );
                          },
                          p({ children }) {
                            return <p className="mb-2 last:mb-0">{children}</p>;
                          },
                          ul({ children }) {
                            return <ul className="list-disc ml-4 mb-2">{children}</ul>;
                          },
                          ol({ children }) {
                            return <ol className="list-decimal ml-4 mb-2">{children}</ol>;
                          },
                        }}
                      >
                        {part.text}
                      </ReactMarkdown>
                    );
                  }
                  return null;
                })}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Input Area */}
      <div className="border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-4">
        <div className="flex gap-2 max-w-4xl mx-auto">
          <Input
            value={input}
            placeholder="Type your message..."
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            className="flex-1"
            classNames={{
              input: "text-base",
              inputWrapper: "bg-gray-100 dark:bg-gray-800 border-none shadow-none hover:bg-gray-200 dark:hover:bg-gray-700"
            }}
          />
          <Button 
            onPress={() => handleSubmit()} 
            className="px-6 bg-blue-500 text-white font-medium hover:bg-blue-600 transition-colors"
            isDisabled={!input.trim()}
          >
            Send
          </Button>
        </div>
      </div>
    </div>
  );
};