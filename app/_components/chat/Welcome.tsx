'use client'
import { PromptInput } from "./PromptInput";
import { ChangeEvent, useState } from "react";
import { randomUUID } from "node:crypto";

export const Welcome = () => {
  const [prompt, setPrompt] = useState("");
  const [typing, SetTyping] = useState('')
  const [promptArr, setPromptArr] = useState<string[]>([])
  const handleChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    SetTyping(event.target.value)
  }
  const handleClick = () => {
    if (typing === '') return
    setPrompt(typing);
    SetTyping('');
    setPromptArr((current) => [...current, typing])
  }
  return (
  <section className="mx-auto flex min-h-full w-full max-w-4xl flex-col justify-center px-5 py-10 sm:px-8">
    <div className="mx-auto w-full max-w-3xl">
      <div className={`${prompt ? 'hidden' : ''}`}>
        <p className="mb-4 text-sm font-medium text-teal-300">
          Your AI assistant
        </p>
        <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-zinc-50 sm:text-6xl">
          A good place to <span className="text-teal-300">start.</span>
        </h1>
        <p className="mt-4 max-w-xl leading-7 text-zinc-400">
          Write down an idea or question. Chat is currently unavailable, and
          drafts clear when you leave this page.
        </p>
      </div>
      <div>
        {promptArr.map((prom) => (
          <div key={crypto.randomUUID()} className="flex flex-col">
            <div className="w-min self-end px-5 py-3.5 text-base text-[#F4F4F5] bg-[#134E4A80] rounded-br-md rounded-3xl ">{prom}</div>
            <div className="self-start">
              <div></div>
              <div className="text-base text-[#E4E4E7]">
                <div>AI Assistant</div>
                <div>shaa</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8">
        <PromptInput mode="chat" prompt={prompt} handleClick={handleClick} handleChange={handleChange} typing={typing} />
      </div>
    </div>
  </section>
)}
