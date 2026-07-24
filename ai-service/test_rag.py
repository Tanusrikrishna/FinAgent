from app.rag import FinancialKnowledgeRetriever

retriever = FinancialKnowledgeRetriever()

plan = {
    "knowledge": [
        "sip"
    ]
}

docs = retriever.get_context(

    question="What is SIP?",

    retrieval_plan=plan

)

print("=" * 80)

print(f"Retrieved {len(docs)} documents\n")

for i, doc in enumerate(docs, start=1):

    print("=" * 80)

    print(f"Document {i}")

    print(f"Source : {doc['source']}")

    print(f"Page   : {doc['page']}")

    print()

    print(doc["content"][:700])

    print("\n")