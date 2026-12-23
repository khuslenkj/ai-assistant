import { Welcome } from "./_components";
import { PromptInput } from "./_components";

const Page = () => (
  <main className="relative isolate flex flex-1 flex-col bg-[#091414]">
    <Welcome>
      <PromptInput mode="chat"/>
    </Welcome>
  </main>
);

export default Page;
