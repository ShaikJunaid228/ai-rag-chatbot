"use client";

import { useRef, useState } from "react";

import { API_BASE_URL } from "@/lib/api";

export default function UploadBox() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState("Choose a PDF to build your knowledge base.");
  const [isUploading, setIsUploading] = useState(false);

  const uploadFile = async (file?: File) => {
    if (!file) return;

    if (!file.name.toLowerCase().endsWith(".pdf")) {
      setStatus("Only PDF files are supported right now.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    setIsUploading(true);
    setStatus("Uploading and embedding your PDF...");

    try {
      const res = await fetch(`${API_BASE_URL}/upload`, {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const error = await res.json().catch(() => null);
        throw new Error(error?.detail ?? "Upload failed");
      }

      const data = await res.json();
      setStatus(`Processed ${data.filename} into ${data.chunks} searchable chunks.`);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Upload failed");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <section className="rounded-[2rem] border border-black/10 bg-[var(--panel)] p-6 shadow-2xl shadow-orange-950/10">
      <div className="flex flex-col gap-5">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[var(--accent-dark)]">
            Step 1
          </p>
          <h2 className="mt-2 text-3xl font-black tracking-tight">Upload a PDF</h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-[var(--muted)]">
            The backend saves the file, extracts pages, chunks the text, creates embeddings,
            and stores them in ChromaDB.
          </p>
        </div>

        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={isUploading}
          className="group relative overflow-hidden rounded-3xl border border-dashed border-black/20 bg-white/70 px-6 py-10 text-left transition hover:-translate-y-0.5 hover:border-[var(--accent)] hover:shadow-xl disabled:cursor-wait disabled:opacity-70"
        >
          <span className="absolute right-6 top-5 rounded-full bg-[var(--accent)] px-3 py-1 text-xs font-bold text-white">
            PDF
          </span>
          <span className="block text-lg font-bold">
            {isUploading ? "Processing..." : "Drop zone ready"}
          </span>
          <span className="mt-2 block text-sm text-[var(--muted)]">
            Click here to select your document.
          </span>
        </button>

        <input
          ref={inputRef}
          className="hidden"
          type="file"
          accept=".pdf"
          onChange={(event) => uploadFile(event.target.files?.[0])}
        />

        <p className="rounded-2xl bg-black/[0.04] px-4 py-3 text-sm text-[var(--muted)]">
          {status}
        </p>
      </div>
    </section>
  );
}
