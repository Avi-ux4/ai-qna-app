from langchain.vectorstores import FAISS
from langchain.embeddings import OpenAIEmbeddings

db = None

def store_text(text):
    global db
    chunks = [text[i:i+500] for i in range(0, len(text), 500)]

    embeddings = OpenAIEmbeddings()
    db = FAISS.from_texts(chunks, embeddings)

def get_db():
    return db