"use client";

import { Textarea } from "@/components/ui/textarea";
import { ChangeEvent, Dispatch, SetStateAction, useState } from "react";
import { Image as ImageIcon, MessageSquare, ArrowUp } from "lucide-react";

type PromptInputProps = {
  mode: "chat" | "image";
  prompt: string;
  typing: string
  handleChange: (event: ChangeEvent<HTMLTextAreaElement>) => void
  handleClick: () => void
};

export const PromptInput = ({ mode, prompt, typing, handleChange, handleClick }: PromptInputProps) => {
  const ModeIcon = mode === "image" ? ImageIcon : MessageSquare;

  return (
    <div
      className={`mx-auto w-full max-w-3xl ${mode === "chat" && prompt ? "fixed bottom-0" : ""}`}
    >
      <div className="rounded-3xl border border-white/10 bg-[#132725] p-3 shadow-2xl shadow-black/20 transition-colors focus-within:border-teal-300/40 sm:p-4">
        <label className="sr-only" htmlFor={`${mode}-draft`}>
          {mode === "image" ? "Image description" : "Message draft"}
        </label>
        <Textarea
          id={`${mode}-draft`}
          className="min-h-20 max-h-48 resize-none border-0 bg-transparent px-2 py-2 text-zinc-100 shadow-none placeholder:text-zinc-500 focus-visible:ring-0"
          placeholder={
            mode === "image" ? "Describe an image…" : "Write a draft…"
          }
          value={typing}
          maxLength={8000}
          onChange={handleChange}
        />
        <div className="flex justify-between">
          <div className="flex items-center gap-2 px-1 pt-2 text-xs text-zinc-400">
            <ModeIcon className="shrink-0 text-teal-300" size={16} />
            <span>
              {mode === "image" ? "Image generation" : "Chat"} is unavailable.
              Drafts stay on this page.
            </span>
          </div>
          <button onClick={handleClick} className="flex items-end gap-2 bg-sidebar-ring px-4 py-2 text-sm text-[#042F2E] font-semibold rounded-xl ">
            <ArrowUp size={18}/>
            <span>Send</span>
          </button>
        </div>
      </div>
    </div>
  );
};
