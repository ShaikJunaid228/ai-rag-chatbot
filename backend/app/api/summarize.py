from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from app.rag.llm import get_llm
from app.rag.vector_store import get_vector_store

router = APIRouter(tags=["Summaries"])


class SummaryRequest(BaseModel):
    topic: str = "Summarize the uploaded PDF"


@router.post("/summarize")
async def summarize(req: SummaryRequest):
    db = get_vector_store()
    docs = db.similarity_search(req.topic, k=8)
    context = "\n\n".join(doc.page_content for doc in docs)

    if not context:
        raise HTTPException(status_code=404, detail="No indexed PDF content found")

    llm = get_llm()
    response = llm.invoke(
        f"""
Create a clear, concise summary using ONLY this PDF context.

Context:
{context}
"""
    )

    return {"summary": response.content}
