"use client";
import { Orbit, Loader } from "lucide-react";
import { useWorkspaceContext } from "../WorkspaceProvider";
import { useEffect, useRef } from "react";

export const Thread = () => {
  const { turns, pending } = useWorkspaceContext();
  const tail = useRef<HTMLDivElement>(null);
  const answerLength = turns.at(-1)?.answer.length;
  useEffect(() => {
    tail.current?.scrollIntoView({ block: "end" });
  }, [turns.length, answerLength, pending]);
  return (
    <div className="space-y-10 wrap-anywhere">
      {turns.map((turn, index) => (
        <div key={crypto.randomUUID()} className="flex flex-col">
          <div className="max-w-3/5 self-end px-5 py-3.5 text-base text-[#F4F4F5] bg-[#134E4A80] rounded-br-md rounded-3xl ">
            {turn.prompt}
          </div>
          <div className="self-start flex gap-4 max-w-4/5">
            <div className="size-9 flex justify-center items-center shrink-0 border border-[#5EEAD433] rounded-xl text-xl bg-[#5EEAD41A]  text-teal-300 ">
              {!pending || index !== turns.length - 1 ? (
                <Orbit strokeWidth={2} />
              ) : (
                <Loader strokeWidth={2} className="animate-spin" />
              )}
            </div>
            <div className="text-base text-[#E4E4E7]">
              <div>AI Assistant</div>
              <div>{turn.answer}</div>
            </div>
          </div>
        </div>
      ))}
      <div ref={tail} className="m-0" />
    </div>
  );
};
