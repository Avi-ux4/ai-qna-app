from langchain.chat_models import ChatOpenAI
from vector_store import get_db

llm = ChatOpenAI(model="gpt-3.5-turbo")

def ask_question(query):
    db = get_db()

    if db is None:
        return "Upload a file first"

    docs = db.similarity_search(query)
    context = " ".join([d.page_content for d in docs])

    prompt = f"Answer based on:\n{context}\n\nQuestion: {query}"
    return llm.predict(prompt)