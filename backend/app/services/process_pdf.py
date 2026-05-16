from pathlib import Path

from app.rag.chunking import chunk_documents
from app.rag.embeddings import get_embedding_model
from app.rag.pdf_loader import load_pdf
from app.rag.vector_store import create_vector_store


def process_pdf(file_path: str | Path):
    docs = load_pdf(file_path)
    chunks = chunk_documents(docs)
    embeddings = get_embedding_model()
    create_vector_store(chunks, embeddings)

    return {
        "documents": len(docs),
        "chunks": len(chunks),
    }
