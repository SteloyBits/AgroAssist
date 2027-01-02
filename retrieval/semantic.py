"""Dense vector similarity search wrapper over ChromaDB.

Owner: Retrieval Lead (Person 5).
"""


def semantic_search(query: str, filters: dict | None = None, top_k: int = 5) -> list[dict]:
    """Return top_k semantically similar chunks with scores and metadata."""
    raise NotImplementedError("Connect to backend/db/chroma_store.py collection.")
