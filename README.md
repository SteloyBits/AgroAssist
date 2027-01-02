# AgroAssist

AI-powered, citation-backed agricultural advisory platform for Nigeria (RAG + hybrid search).

## Structure

```text
agroassist/
├── frontend/                  # Vanilla HTML5 / CSS3 / ES6+ JS (zero build step)
│   ├── index.html             # /        — Hero, Threshold scroll exhibition, Discovery, Footer
│   ├── chat/index.html        # /chat/   — Clean chatbot workspace (empty until user input)
│   ├── login/index.html       # /login/  — Login page
│   ├── signup/index.html      # /signup/ — Sign up page
│   ├── assets/images/         # Production imagery
│   ├── styles/main.css        # Shared design tokens, layouts, animations, responsive rules
│   └── js/
│       ├── ui.js              # All UI interactions, spotlight, scroll animations, chat & forms (Person 1)
│       ├── api.js             # ES6 Fetch API stub matching PRD §5 contract (Person 2)
│       └── india-map.js       # Static mainland India SVG paths
├── backend/
│   ├── main.py                # FastAPI app, CORS, routes (Person 3)
│   ├── schemas.py             # Pydantic models (Person 3)
│   ├── services/
│   │   ├── llm_service.py     # LLM orchestration & citations (Person 3)
│   │   └── doc_service.py     # PDF extraction & chunking (Person 4)
│   └── db/
│       └── chroma_store.py    # ChromaDB persistence (Person 4)
├── retrieval/
│   ├── semantic.py            # Dense vector search (Person 5)
│   ├── keyword.py             # BM25 lexical search (Person 5)
│   ├── hybrid.py              # Score fusion / RRF (Person 5)
│   └── eval.py                # Retrieval evaluation (Person 5)
├── .env.example
└── .gitignore
```

## Team Ownership

- **Person 1 (Frontend UI/UX):** `frontend/index.html`, `frontend/chat/`, `frontend/login/`, `frontend/signup/`, `frontend/styles/`, `frontend/js/ui.js`
- **Person 2 (Frontend Integration & State):** `frontend/js/api.js` (set `API_BASE_URL` when connecting to FastAPI)
- **Person 3 (Backend API & LLM):** `backend/main.py`, `backend/schemas.py`, `backend/services/llm_service.py`
- **Person 4 (Data Pipeline & Vector DB):** `backend/services/doc_service.py`, `backend/db/chroma_store.py`
- **Person 5 (Retrieval Lead):** `retrieval/`

## Run Frontend Locally

No `npm install` or build step required. Serve `frontend/` with any static server:

```powershell
python -m http.server 3005 --directory frontend
```

Then open:
- `http://localhost:3005/`
- `http://localhost:3005/chat/`
- `http://localhost:3005/login/`
- `http://localhost:3005/signup/`
