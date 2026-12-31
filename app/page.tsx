"use client"
import { useState, useRef, useEffect } from "react";
import { generateText } from "@/app/action/aiAction";
import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";

type Message = {
  role: "user" | "assistant";
  content: string;
};

function CodeBlock({ children, ...props }: React.HTMLAttributes<HTMLPreElement>) {
  const [copied, setCopied] = useState(false);
  const preRef = useRef<HTMLPreElement>(null);

  const handleCopy = () => {
    const text = preRef.current?.innerText || "";
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group my-3">
      <button
        type="button"
        onClick={handleCopy}
        className="absolute right-2 top-2 text-xs bg-neutral-700 hover:bg-neutral-600 text-white px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
      >
        {copied ? "Copied!" : "Copy"}
      </button>
      <pre ref={preRef} {...props} className="!bg-[#0d1117] !p-4 rounded-md overflow-x-auto">
        {children}
      </pre>
    </div>
  );
}

export default function Home() {
  const [Prompt, setPrompt] = useState<string>("");
  const [Response, setResponse] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [Response, isLoading]);

  const handleSendPrompt = async (e?: React.SyntheticEvent<HTMLFormElement>) => {
    if (e) e.preventDefault();
    if (!Prompt.trim() || isLoading) return;

    const currentPrompt = Prompt;
    setPrompt("");
    setError("");
    setIsLoading(true);

    setResponse((prev) => [...prev, { role: "user", content: currentPrompt }]);

    try {
      const response = await generateText(currentPrompt);

      setResponse((prev) => [...prev, { role: "assistant", content: "" }]);
      const words = response.split(" ");
      let currentText = "";

      for (let i = 0; i < words.length; i++) {
        currentText += (i === 0 ? "" : " ") + words[i];
        setResponse((prev) => {
          const updated = [...prev];
          updated[updated.length - 1] = { role: "assistant", content: currentText };
          return updated;
        });
        await new Promise((res) => setTimeout(res, 25));
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="flex w-screen h-screen flex-col overflow-y-auto items-center justify-between px-24 py-6 pb-20">
      {(Response.length > 0 || error) && (
        <div className="response-area w-full h-[97%] overflow-y-auto border p-4 rounded-md space-y-4">
          {Response.map((msg, index) => (
            <div
              key={index}
              className={`p-3 rounded-md ${
                msg.role === "user"
                  ? "bg-neutral-800 ml-auto max-w-[80%] text-white"
                  : "bg-neutral-900 border border-neutral-800"
              }`}
            >
              <h1 className="text-sm font-bold mb-1 text-neutral-400">
                {msg.role === "user" ? "You:" : "Response:"}
              </h1>
              <div className="prose prose-invert max-w-none">
                <ReactMarkdown
                  rehypePlugins={[rehypeHighlight]}
                  components={{ pre: CodeBlock }}
                >
                  {msg.content}
                </ReactMarkdown>
              </div>
            </div>
          ))}

          {isLoading && Response[Response.length - 1]?.role === "user" && (
            <p className="text-neutral-400 animate-pulse p-2">Thinking...</p>
          )}

          {error && (
            <p className="text-red-400 bg-red-950/40 border border-red-800 p-3 rounded-md">
              {error}
            </p>
          )}

          <div ref={bottomRef} />
        </div>
      )}

      <form
        onSubmit={handleSendPrompt}
        className="input-area fixed bottom-6 px-5 py-2 flex w-full items-center justify-center"
      >
        <input
          type="text"
          placeholder="Type your message..."
          className="border p-2 rounded-md w-[80%] outline-none"
          value={Prompt}
          onChange={(e) => setPrompt(e.target.value)}
        />
        <button
          type="submit"
          disabled={isLoading}
          className="bg-neutral-700 text-white p-2 cursor-pointer rounded-md ml-4 w-[8%] active:scale-95 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? "..." : "Send"}
        </button>
      </form>
    </main>
  );
}