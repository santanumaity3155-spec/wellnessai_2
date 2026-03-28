"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";

// ❗ TEMP FIX: remove ToggleGroup if not installed
// import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

const languages = ["Hindi", "Bengali", "Telugu", "Marathi", "Tamil", "English"];

const suggestions = [
  "I'm feeling mild fever since last night.",
  "Can you suggest a diet for diabetes control?",
  "I have a headache and low energy today.",
  "What are the side effects of this medicine?",
  "Can you remind me to take my BP tablets daily?",
];

export default function Page() {
  const [selectedLanguage, setSelectedLanguage] = useState("English");
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<string[]>([]);

  const handleSend = () => {
    if (!input.trim()) return;

    setMessages((prev) => [...prev, input]);
    setInput("");
  };

  return (
    <div className="bg-[#cff2f1] w-full min-h-screen flex flex-col items-center p-6">
      
      {/* Heading */}
      <h1 className="text-4xl font-medium mb-4 text-center">
        How can we assist you today?
      </h1>

      <h2 className="text-2xl mb-4">Choose your language</h2>

      {/* ✅ SIMPLE LANGUAGE BUTTONS (instead of ToggleGroup) */}
      <div className="flex gap-3 mb-6 flex-wrap justify-center">
        {languages.map((lang) => (
          <button
            key={lang}
            onClick={() => setSelectedLanguage(lang)}
            className={`px-4 py-2 rounded ${
              selectedLanguage === lang
                ? "bg-blue-500 text-white"
                : "bg-white"
            }`}
          >
            {lang}
          </button>
        ))}
      </div>

      {/* Chat Messages */}
      <div className="w-full max-w-2xl mb-4">
        {messages.map((msg, index) => (
          <div
            key={index}
            className="bg-white p-3 rounded-lg shadow mb-2"
          >
            {msg}
          </div>
        ))}
      </div>

      {/* Input Box */}
      <div className="w-full max-w-2xl flex gap-2 mb-6">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Share your health concern here..."
          className="flex-1 p-3 rounded-lg border outline-none"
        />
        <button
          onClick={handleSend}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg"
        >
          Send
        </button>
      </div>

      {/* Suggestions */}
      <Card className="w-full max-w-2xl">
        <CardContent className="p-4 flex flex-col gap-2">
          {suggestions.map((suggestion, index) => (
            <p
              key={index}
              onClick={() => setInput(suggestion)}
              className="cursor-pointer hover:opacity-70"
            >
              {suggestion}
            </p>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}