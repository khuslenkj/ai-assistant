"use client";
import { Thread } from "./Thread";
import { useWorkspaceContext } from "../WorkspaceProvider";
import { PromptInput } from "./PromptInput";

export const Welcome = () => {
  const { turns } = useWorkspaceContext();

  return (
    <section className="mx-auto flex min-h-0 w-full max-w-4xl flex-1 flex-col">
      <div className="min-h-0 flex-1 overflow-y-auto px-5 py-6 sm:px-8">
        <div className="mx-auto flex min-h-full w-full max-w-3xl flex-col">
          <div className={turns.length ? "hidden" : "my-auto"}>
            <p className="mb-4 text-sm font-medium text-teal-300">
              Your AI assistant
            </p>
            <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-zinc-50 sm:text-6xl">
              A good place to <span className="text-teal-300">start.</span>
            </h1>
            <p className="mt-4 max-w-xl leading-7 text-zinc-400">
              Write down an idea or question.
            </p>
          </div>
          <Thread />
        </div>
      </div>
      <div className="shrink-0 px-5 pt-2 pb-4 sm:px-8 sm:pb-6">
        <PromptInput mode="chat" />
      </div>
    </section>
  );
};
