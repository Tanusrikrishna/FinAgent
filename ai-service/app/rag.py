import os
from pathlib import Path
from typing import List, Dict

from langchain_community.document_loaders import PyPDFDirectoryLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter

from langchain_chroma import Chroma
from langchain_huggingface import HuggingFaceEmbeddings


class FinancialKnowledgeRetriever:

    def __init__(self):

        self.documents_path = Path("knowledge/documents")
        self.vector_store_path = Path("knowledge/vector_store")

        self.embedding_model = HuggingFaceEmbeddings(
            model_name="BAAI/bge-small-en-v1.5"
        )

        self.vector_store = None

        self._initialize()

    # ---------------------------------------------------------
    # Initialize
    # ---------------------------------------------------------

    def _initialize(self):

        if self._vector_store_exists():

            self.vector_store = Chroma(

                persist_directory=str(self.vector_store_path),

                embedding_function=self.embedding_model

            )

        else:

            self._build_vector_store()

    # ---------------------------------------------------------
    # Check Existing DB
    # ---------------------------------------------------------

    def _vector_store_exists(self):

        return self.vector_store_path.exists() and any(
            self.vector_store_path.iterdir()
        )

    # ---------------------------------------------------------
    # Build Vector Store
    # ---------------------------------------------------------

    def _build_vector_store(self):

        loader = PyPDFDirectoryLoader(

            str(self.documents_path)

        )

        documents = loader.load()

        splitter = RecursiveCharacterTextSplitter(

            chunk_size=700,

            chunk_overlap=120

        )

        chunks = splitter.split_documents(documents)

        self.vector_store = Chroma.from_documents(

            documents=chunks,

            embedding=self.embedding_model,

            persist_directory=str(self.vector_store_path)

        )

    # ---------------------------------------------------------
    # Retrieve Knowledge
    # ---------------------------------------------------------

    def get_context(

        self,

        question: str,

        retrieval_plan: Dict

    ) -> List[Dict]:

        knowledge_topics = retrieval_plan.get(

            "knowledge",

            []

        )

        if len(knowledge_topics) == 0:

            return []

        search_query = question

        if knowledge_topics:

            search_query += " " + " ".join(knowledge_topics)

        documents = self.vector_store.similarity_search(

            search_query,

            k=4

        )

        results = []

        for doc in documents:

            results.append(

                {

                    "source":

                    os.path.basename(

                        doc.metadata.get(

                            "source",

                            "Unknown"

                        )

                    ),

                    "page":

                    doc.metadata.get(

                        "page",

                        0

                    ),

                    "content":

                    doc.page_content

                }

            )

        return results