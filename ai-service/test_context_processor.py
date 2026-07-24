from app.query_analyzer import QueryAnalyzer
from app.postgres_context import PostgresRetriever
from app.rag import FinancialKnowledgeRetriever
from app.context_processor import ContextProcessor


# ---------------------------------------
# User Question
# ---------------------------------------

question = "Can I invest ₹5000 every month in SIP?"

user_id = 1

# ---------------------------------------
# Initialize Components
# ---------------------------------------

analyzer = QueryAnalyzer()

postgres = PostgresRetriever()

rag = FinancialKnowledgeRetriever()

# ---------------------------------------
# Query Analysis
# ---------------------------------------

analysis = analyzer.analyze(question)

print("\n================ QUERY ANALYSIS ================\n")

print(analysis)

# ---------------------------------------
# PostgreSQL Retrieval
# ---------------------------------------

sql_context = postgres.get_context(

    user_id=user_id,

    retrieval_plan=analysis["retrieval_plan"]

)

print("\n================ SQL CONTEXT ================\n")

print(sql_context)

# ---------------------------------------
# RAG Retrieval
# ---------------------------------------

rag_context = rag.get_context(

    question=question,

    retrieval_plan=analysis["retrieval_plan"]

)

print("\n================ RAG DOCUMENTS ================\n")

print(f"Retrieved {len(rag_context)} documents")

# ---------------------------------------
# Context Processor
# ---------------------------------------

processed = ContextProcessor.process(

    analysis,

    sql_context,

    rag_context

)

print("\n================ PROCESSED CONTEXT ================\n")

print(processed)