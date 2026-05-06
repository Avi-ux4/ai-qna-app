import fitz
import whisper
from vector_store import store_text

model = whisper.load_model("base")

def process_file(path):
    if path.endswith(".pdf"):
        doc = fitz.open(path)
        text = ""
        for page in doc:
            text += page.get_text()

        store_text(text)
        return {"type": "pdf", "preview": text[:200]}

    else:
        result = model.transcribe(path)
        text = result["text"]

        store_text(text)
        return {"type": "audio", "preview": text[:200]}