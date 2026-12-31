# Next.js AI Chat

A minimal, responsive AI chat interface built with **Next.js**, **React**, **Tailwind CSS**, and **React Markdown**. Send prompts to an AI backend via Next.js Server Actions and get formatted, syntax-highlighted Markdown responses with a smooth streaming effect.

## Features

* **Multi-message chat history** with distinct user and AI message bubbles and automatic scrolling to the latest message
* **Smooth streaming effect** that reveals AI responses word-by-word
* **Loading & error states** with a pulsing `Thinking...` indicator, disabled submit button while waiting, and friendly error handling
* **Keyboard submit** — press **Enter** or click **Send** to submit prompts
* **Full Markdown rendering** (headings, lists, tables, code blocks) via `react-markdown` and `@tailwindcss/typography`
* **Syntax highlighting** for code blocks using `rehype-highlight` and `highlight.js` (`github-dark` theme)
* **One-click Copy button** on every code block (appears on hover)
* **Responsive layout** designed to look clean on both desktop and mobile screens
* Powered by Next.js **Server Actions** (`app/action/aiAction.tsx`)

## Tech Stack

* **Framework:** [Next.js](https://nextjs.org/) (App Router + Turbopack)
* **Language:** TypeScript
* **Styling:** Tailwind CSS + `@tailwindcss/typography`
* **Markdown & Code Highlighting:** `react-markdown`, `rehype-highlight`, `highlight.js`
* **AI SDK:** `@google/genai`

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/shreylism/nextjs-ai-chat.git
cd nextjs-ai-chat
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Create a `.env` file in the root directory and add your AI API key:

```env
API_KEY=your_api_key_here
```

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to start chatting.

## Build for Production

```bash
npm run build
npm run start
```