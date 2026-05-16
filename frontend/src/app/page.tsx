import ChatBox from "@/components/ChatBox";
import UploadBox from "@/components/UploadBox";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-8 px-5 py-8 sm:px-8 lg:py-12">
      <section className="overflow-hidden rounded-[2.5rem] border border-black/10 bg-white/45 p-8 shadow-2xl shadow-orange-950/10 backdrop-blur">
        <div className="max-w-3xl">
          <p className="text-sm font-black uppercase tracking-[0.32em] text-[var(--accent-dark)]">
            AI PDF RAG Chatbot
          </p>
          <h1 className="mt-4 text-5xl font-black tracking-[-0.05em] text-[var(--foreground)] sm:text-7xl">
            Turn dense PDFs into a grounded conversation.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--muted)]">
            Upload a document, let the backend index it with ChromaDB, then ask questions
            with citations from the retrieved chunks.
          </p>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <UploadBox />
        <ChatBox />
      </div>
    </main>
  );
}
