# 💰 FinAgent AI - Personalized Financial Planning Assistant

![React](https://img.shields.io/badge/Frontend-React-blue)
![Node.js](https://img.shields.io/badge/Backend-Node.js-green)
![FastAPI](https://img.shields.io/badge/AI-FastAPI-009688)
![PostgreSQL](https://img.shields.io/badge/Database-PostgreSQL-blue)
![ChromaDB](https://img.shields.io/badge/RAG-ChromaDB-orange)
![OpenRouter](https://img.shields.io/badge/LLM-OpenRouter-purple)

---

## 📖 Overview

FinAgent AI is an intelligent financial planning assistant that combines **structured financial data** with **Retrieval-Augmented Generation (RAG)** to deliver personalized financial recommendations.

Unlike traditional AI chatbots, FinAgent AI understands a user's financial profile, transaction history, goals, and financial knowledge before generating recommendations.

The project follows a **Hybrid AI Architecture**, where structured financial information is retrieved from PostgreSQL while financial knowledge is retrieved from a ChromaDB vector database before being sent to the Large Language Model.

---

# ✨ Features

- 🔐 JWT Authentication
- 👤 User Profile Management
- 💰 Income & Expense Tracking
- 🎯 Financial Goal Management
- 📊 Personalized Financial Analysis
- 📚 Financial Knowledge Retrieval (RAG)
- 🤖 AI-powered Financial Advisor
- 📈 Investment & Budget Recommendations
- 🧠 Intent-Aware Query Analysis

---

# 🏗 System Architecture

```
                        React Frontend
                              │
                              ▼
                    Node.js (Express API)
                              │
                              ▼
                  FastAPI AI Service (Python)
                              │
                              ▼
                    Semantic Query Analyzer
                              │
                              ▼
                  Generates Retrieval Plan
                              │
                ┌─────────────┴─────────────┐
                ▼                           ▼
      PostgreSQL Retriever          ChromaDB RAG
   (Financial User Data)      (Financial Knowledge PDFs)
                │                           │
                └─────────────┬─────────────┘
                              ▼
                    Context Processor
                              ▼
                     Context Builder
                              ▼
                     Prompt Composer
                              ▼
                  Recommendation Engine
                              ▼
                     OpenRouter LLM
                              ▼
                Personalized AI Response
```

---

# 🧠 AI Workflow

## Step 1 - User Query

The user asks a financial question through the React application.

Example:

> "Can I invest ₹5000 every month in SIP?"

---

## Step 2 - Semantic Query Analysis

The Query Analyzer identifies:

- User Intent
- Confidence Score
- Retrieval Plan

Example:

```json
{
  "intent": "investment_recommendation",
  "confidence": 0.98,
  "retrieval_plan": {
    "profile": [
      "monthly_income",
      "risk_level",
      "financial_experience"
    ],
    "summary": [
      "current_balance",
      "total_income",
      "total_expense"
    ],
    "transactions": [
      "last_5"
    ],
    "goals": [
      "active_goals"
    ],
    "knowledge": [
      "sip",
      "mutual funds",
      "risk"
    ]
  }
}
```

---

## Step 3 - Hybrid Retrieval

The Retrieval Plan determines which data should be fetched.

### PostgreSQL

Retrieves

- User Profile
- Financial Summary
- Transactions
- Goals

### ChromaDB

Retrieves

Relevant financial knowledge from official financial education documents including:

- RBI Financial Literacy
- SEBI Investor Education
- Mutual Fund Guides
- SIP Documentation
- Financial Planning Guides

---

## Step 4 - Context Processing

The Context Processor combines both structured and unstructured data into a clean AI-ready context.

It removes unnecessary information while preserving important financial insights.

---

## Step 5 - Prompt Generation

The Prompt Composer creates a personalized prompt by combining

- User Financial Profile
- Spending Summary
- Goals
- Retrieved Financial Knowledge
- User Question

---

## Step 6 - AI Recommendation

The Recommendation Engine sends the final prompt to OpenRouter and generates a personalized financial recommendation.

---

# 💻 Tech Stack

## Frontend

- React.js
- Tailwind CSS
- Axios

## Backend

- Node.js
- Express.js
- JWT Authentication

## AI Service

- Python
- FastAPI
- LangChain
- HuggingFace Embeddings
- ChromaDB
- OpenRouter API

## Database

- PostgreSQL

---

# 📂 Project Structure

```
FinAgent-AI

│
├── frontend/
│
├── backend/
│
└── ai-service/
      │
      ├── app/
      │      ├── query_analyzer.py
      │      ├── postgres_context.py
      │      ├── rag.py
      │      ├── context_processor.py
      │      ├── context_builder.py
      │      ├── prompts.py
      │      ├── recommender.py
      │      └── main.py
      │
      ├── knowledge/
      │
      └── requirements.txt
```

---

# 🗄 Database

PostgreSQL stores

- Users
- Financial Profile
- Transactions
- Financial Goals

ChromaDB stores vector embeddings of financial education documents for Retrieval-Augmented Generation.

---

# 🤖 AI Capabilities

The assistant can provide

- Budget Analysis
- Savings Advice
- Expense Analysis
- Goal Planning
- Investment Guidance
- Financial Education
- SIP Recommendations
- Mutual Fund Information
- Emergency Fund Planning

---

# 🚀 Running the Project

## Frontend

```bash
npm install
npm run dev
```

---

## Backend

```bash
npm install
npm start
```

---

## AI Service

```bash
pip install -r requirements.txt

uvicorn app.main:app --reload
```

---

# 📌 Future Improvements

- Streaming AI Responses
- Improved Conversational UI
- Better Markdown Rendering
- Interactive Financial Charts
- AI Memory Across Sessions
- LangGraph-based AI Workflow
- Voice Assistant Support
- Multi-language Support

---

# 👨‍💻 Author

**Tanusri Krishna**

Artificial Intelligence & Data Science Student

GitHub:
https://github.com/Tanusrikrishna

---

## ⭐ If you found this project useful, consider giving it a star!