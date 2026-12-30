import Image from "next/image";

import placeholder from "./placeholder.jpg";

export default function Page() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 py-8 text-center">
      <Image
        src={placeholder}
        alt="Casey Murtaugh seated in the studio in front of paintings"
        priority
        placeholder="blur"
        sizes="(max-width: 768px) 100vw, 60vh"
        className="h-auto max-h-[75vh] w-auto max-w-full"
      />
      <div className="space-y-2">
        <h1 className="text-2xl tracking-wide sm:text-4xl">caseymurtaugh.art</h1>
        <p className="text-sm uppercase tracking-[0.3em] text-gray-500">
          Coming soon
        </p>
      </div>
    </main>
  );
}
