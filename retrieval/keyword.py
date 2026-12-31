"""BM25 lexical/keyword retrieval over indexed document chunks.

Owner: Retrieval Lead (Person 5).
"""


def keyword_search(query: str, filters: dict | None = None, top_k: int = 5) -> list[dict]:
    """Return top_k BM25-ranked chunks matching query keywords."""
    raise NotImplementedError("Build BM25 index over tokenized document chunks.")
