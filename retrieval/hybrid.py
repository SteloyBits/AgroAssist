"""Hybrid retrieval combining semantic (dense) and keyword (BM25) search.

Owner: Retrieval Lead (Person 5).
"""


def hybrid_search(
    query: str,
    filters: dict | None = None,
    top_k: int = 5,
    alpha: float = 0.6,
) -> list[dict]:
    """Fuse semantic and keyword results (weighted score or RRF) and return top_k."""
    raise NotImplementedError("Combine semantic_search and keyword_search via RRF or weighted fusion.")
