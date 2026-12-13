import { Conversation } from "@/components/ui";

export default function PlaygroundPage() {

  return (
    <>
      <div className="hidden md:flex w-full border-b border-b-border-color p-2 h-19">

      </div>
      <div className="py-5 px-2">
        <h1 className="text-xl text-white font-semibold">Playground</h1>
        <p className="text-gray text-sm mt-1">Test prompts, tune parameters, and explore what your local models can do.</p>
        <Conversation />
      </div>
    </>
  );
}