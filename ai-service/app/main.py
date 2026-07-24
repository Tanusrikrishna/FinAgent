from fastapi import FastAPI
from pydantic import BaseModel
from app.query_analyzer import QueryAnalyzer
from app.postgres_context import PostgresRetriever
from app.rag import FinancialKnowledgeRetriever
from app.context_processor import ContextProcessor
from app.context_builder import ContextBuilder
from app.recommender import RecommendationEngine

app = FastAPI()

planner = QueryAnalyzer()

postgres = PostgresRetriever()
rag = FinancialKnowledgeRetriever()
engine = RecommendationEngine()

class ChatRequest(BaseModel):
    user_id: int
    message: str

@app.post("/chat")

def chat(request: ChatRequest):
    
   
    analysis = planner.analyze(request.message)
    sql_context = postgres.get_context(
        request.user_id,
        analysis["retrieval_plan"]
    )

    rag_context = rag.get_context(
        request.message,
        analysis["retrieval_plan"]

    )
    processed_context = ContextProcessor.process(
        analysis,
        
        sql_context,

        rag_context

    )

    context = ContextBuilder.build(

        request.message,

        analysis,

        processed_context

    )
    answer = engine.generate(context)

    return {
        "reply": answer
    }