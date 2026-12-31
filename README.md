Next.js AI Chat

A minimal AI chat interface built with Next.js, React, Tailwind CSS, and React Markdown. Send prompts to an AI backend via Next.js Server Actions and get formatted Markdown responses in real time.

Features

Clean, minimal chat interface with a fixed input bar

Full Markdown rendering for AI responses (code blocks, headings, lists, etc.) via react-markdown

Powered by Next.js Server Actions (src/app/action/aiAction.ts)

Instant input clearing after sending a prompt

Tech Stack

Framework: Next.js (App Router + Turbopack)

Language: TypeScript

Styling: Tailwind CSS

Markdown: react-markdown

Getting Started

1. Clone the repository

git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name


2. Install dependencies

npm install


3. Set up environment variables

Create a .env.local file in the root directory and add your AI API key:

API_KEY=your_api_key_here


4. Run the development server

npm run dev


Open http://localhost:3000 in your browser to start chatting.

Build for Production

npm run build
npm run start
