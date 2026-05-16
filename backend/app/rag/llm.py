from langchain_google_genai import ChatGoogleGenerativeAI

from app.core import GEMINI_API_KEY


def get_llm(streaming: bool = False):
    return ChatGoogleGenerativeAI(
        model="gemini-2.5-flash-lite",
        temperature=0,
        google_api_key=GEMINI_API_KEY,
    )


async def stream_answer(query: str, context: str):
    llm = get_llm(streaming=True)
    prompt = f"""
Answer using ONLY the context below. If the answer is not present in the context, say you do not know.

Context:
{context}

Question:
{query}
"""

    async for chunk in llm.astream(prompt):
        if chunk.content:
            yield chunk.content
