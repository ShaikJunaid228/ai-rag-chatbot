import json

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from sse_starlette.sse import EventSourceResponse

from app.rag.llm import get_llm, stream_answer
from app.rag.vector_store import get_vector_store

router = APIRouter(tags=["Chat"])


class ChatRequest(BaseModel):
    query: str


def retrieve_context(query: str):
    db = get_vector_store()
    retriever = db.as_retriever(search_kwargs={"k": 5})
    docs = retriever.invoke(query)
    context = "\n\n".join(doc.page_content for doc in docs)
    sources = [
        {
            "source": doc.metadata.get("source", "uploaded PDF"),
            "page": doc.metadata.get("page"),
            "preview": doc.page_content[:300],
        }
        for doc in docs
    ]
    return context, sources


@router.post("/chat")
async def chat(req: ChatRequest):
    if not req.query.strip():
        raise HTTPException(status_code=400, detail="Query is required")

    context, sources = retrieve_context(req.query)

    if not context:
        return {
            "answer": "I could not find any indexed PDF content yet. Upload and process a PDF first.",
            "sources": [],
        }

    llm = get_llm()
    prompt = f"""
Answer using ONLY the context below. If the answer is not present in the context, say you do not know.

Context:
{context}

Question:
{req.query}
"""
    response = llm.invoke(prompt)

    return {
        "answer": response.content,
        "sources": sources,
    }


@router.get("/chat/stream")
async def chat_stream(query: str):
    if not query.strip():
        raise HTTPException(status_code=400, detail="Query is required")

    context, sources = retrieve_context(query)

    async def event_generator():
        if not context:
            yield {"event": "token", "data": "Upload and process a PDF first."}
            yield {"event": "done", "data": "[]"}
            return

        async for token in stream_answer(query, context):
            yield {"event": "token", "data": token}

        yield {"event": "done", "data": json.dumps(sources)}

    return EventSourceResponse(event_generator())
