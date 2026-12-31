"use client"
import Image from "next/image";
import { useState } from "react";
import {generateText} from "@/app/action/aiAction";
import ReactMarkdown from "react-markdown";

export default function Home() {

  const [Prompt, setPrompt] = useState<string>("");
  const [Response, setResponse] = useState<string>("");

  const handleSendPrompt = async () => {
    const response= await generateText(Prompt);
    setResponse(response);
  }

  return (
    <main className="flex w-screen h-screen flex-col overflow-y-auto items-center justify-between px-24 py-6 pb-20">
      {Response && (
        <div className="response-area w-full h-[97%] overflow-y-auto border p-4 rounded-md">
          <h1 className="text-2xl font-bold mb-4">Response:</h1>
          <ReactMarkdown>{Response}</ReactMarkdown>
        </div>
      )}
      <div className="input-area fixed bottom-6 px-24 py-2 flex w-full items-center justify-center">
        <input
          type="text"
          placeholder="Type your message..."
          className="border p-2 rounded-md w-[80%] outline-none"
          value={Prompt}
          onChange={(e) => setPrompt(e.target.value)}
        />
        <button 
          className="bg-neutral-700 text-white p-2 cursor-pointer rounded-md ml-4 w-[8%] active:scale-95 transition-all duration-200"
          onClick={handleSendPrompt}>
          Send
        </button>
      </div>
    </main>
  );
}
