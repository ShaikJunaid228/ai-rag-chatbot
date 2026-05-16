from langchain_community.vectorstores import Chroma

from app.core import CHROMA_DIR
from app.rag.embeddings import get_embedding_model


def create_vector_store(chunks, embeddings=None):
    db = Chroma.from_documents(
        documents=chunks,
        embedding=embeddings or get_embedding_model(),
        persist_directory=str(CHROMA_DIR),
    )
    db.persist()
    return db


def get_vector_store():
    return Chroma(
        persist_directory=str(CHROMA_DIR),
        embedding_function=get_embedding_model(),
    )
