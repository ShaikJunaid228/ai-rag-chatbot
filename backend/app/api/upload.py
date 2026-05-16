from pathlib import Path
import shutil

from fastapi import APIRouter, File, HTTPException, UploadFile

from app.core import UPLOAD_DIR
from app.services.process_pdf import process_pdf

router = APIRouter(tags=["Upload"])


@router.post("/upload")
async def upload_pdf(file: UploadFile = File(...)):
    filename = Path(file.filename or "").name

    if not filename.lower().endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDF files are allowed")

    file_path = UPLOAD_DIR / filename

    with file_path.open("wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    try:
        result = process_pdf(file_path)
    except Exception as exc:
        raise HTTPException(
            status_code=500,
            detail=f"PDF was uploaded, but processing failed: {exc}",
        ) from exc

    return {
        "message": "PDF uploaded and processed successfully",
        "filename": filename,
        "chunks": result["chunks"],
    }
