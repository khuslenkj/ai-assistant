"use client";
import { createContext, useContext, PropsWithChildren, useState } from "react";
import { generateAssistantImage } from "./chat/actions";
import { usePathname } from "next/navigation";
import { useChat } from "@ai-sdk/react";
import { getChatTurns } from "../libs/chat-message";
import { chatTransport } from "../libs/server-chat-transport";

const WorkspaceContext = createContext<WorkSpace | null>(null);

export const useWorkspaceContext = () => {
  const context = useContext(WorkspaceContext);

  if (!context) {
    throw new Error("error");
  }
  return context;
};

export const WorkspaceProvider = ({ children }: PropsWithChildren) => {
  const isImagePage = usePathname() === "/generate-image";
  const [isGeneratingImage, setIsGeneratingImage] = useState<boolean>(false);
  const [image, setImage] = useState<GenerateImage | null>(null);

  const { sendMessage, messages, status } = useChat({transport:chatTransport});

  const isChatBusy = status === "submitted" || status === "streaming";

  const pending = isImagePage ? isGeneratingImage : isChatBusy;

  const turns = getChatTurns(messages)
  console.log(turns)

  const send = async (rawPrompt: string) => {
    const prompt = rawPrompt.trim();

    try {
      if (isImagePage) {
        setIsGeneratingImage(true);
        const generatedImage = await generateAssistantImage(prompt);
        setIsGeneratingImage(false);
        setImage(generatedImage);
      } else {
        return await sendMessage({ text: prompt });
      };
    } catch {
      return;
    }
  };
  return (
    <WorkspaceContext.Provider
      value={{
        turns,
        image,
        pending,
        send,
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
};
