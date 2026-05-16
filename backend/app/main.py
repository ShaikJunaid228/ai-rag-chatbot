from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.summarize import router as summarize_router
from app.api.chat import router as chat_router
from app.api.upload import router as upload_router
from app.auth.routes import router as auth_router
from app.core import FRONTEND_ORIGIN

app = FastAPI(title="AI RAG Chatbot Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[FRONTEND_ORIGIN, "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(upload_router)
app.include_router(chat_router)
app.include_router(summarize_router)
app.include_router(auth_router)


@app.get("/")
def home():
    return {"message": "AI RAG Backend Running"}
