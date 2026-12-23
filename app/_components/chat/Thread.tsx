import { Orbit } from "lucide-react"

export const Thread = () => {
  return (
    <div className="overflow-y-auto h-full origin-bottom bottom-40">
        {promptArr.map((prom) => (
          <div key={crypto.randomUUID()} className="flex flex-col">
            <div className="w-min self-end px-5 py-3.5 text-base text-[#F4F4F5] bg-[#134E4A80] rounded-br-md rounded-3xl ">{prom}</div>
            <div className="self-start flex gap-">
              <div><Orbit className="size-5 text-teal-300" strokeWidth={2} /></div>
              <div className="text-base text-[#E4E4E7]">
                <div>AI Assistant</div>
                <div>shaa</div>
              </div>
            </div>
          </div>
        ))}
      </div>
  )
}
