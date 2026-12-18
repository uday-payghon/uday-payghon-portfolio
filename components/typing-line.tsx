"use client";

export function TypingLine() {
  return (
    <div className="mt-5 flex min-h-8 items-center font-mono text-base text-emerald-300 sm:text-lg">
      <span className="mr-3 text-cyan-300">&gt;</span>
      <span className="typing-text">App, Web & Cyber Security Developer</span>
      <span className="typing-cursor ml-2 h-6 w-2 bg-emerald-300" />
    </div>
  );
}
