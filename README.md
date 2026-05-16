# AI RAG Chatbot

Full-stack PDF RAG chatbot with a Next.js frontend and FastAPI backend.

## Current MVP

- Upload PDF files.
- Extract and chunk PDF text.
- Store embeddings in ChromaDB.
- Ask questions against retrieved context.
- Generate Gemini answers with citations.
- Stream responses with Server-Sent Events.
- Scaffolded auth, PostgreSQL, Redis/Celery, OCR, summaries, and Docker.

## Local Backend

```powershell
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
```

Edit `backend/.env` and set:

```env
GEMINI_API_KEY=your_gemini_api_key
```

You can create a Gemini API key from Google AI Studio:

```text
https://aistudio.google.com/app/apikey
```

Run:

```powershell
uvicorn app.main:app --reload
```

Open `http://127.0.0.1:8000/docs`.

## Local Frontend

```powershell
cd frontend
npm install
npm run dev
```

Open `http://localhost:3000`.

## Docker

```powershell
docker compose up --build
```

## Important Next Steps

1. Replace `backend/.env` placeholder values with real secrets.
2. Run `pip install -r requirements.txt` inside the backend virtual environment.
3. Run `npm install` in `frontend` once package registry access works.
4. Start backend before uploading PDFs from the frontend.
5. Wire auth routes to PostgreSQL before using authentication in production.
6. Install Tesseract OCR on your OS before using scanned-PDF OCR.
