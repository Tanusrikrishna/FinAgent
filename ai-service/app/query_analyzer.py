import os
import json
import requests
from dotenv import load_dotenv

load_dotenv()


class QueryAnalyzer:

    def __init__(self):

        self.url = "https://openrouter.ai/api/v1/chat/completions"

        self.headers = {
            "Authorization": f"Bearer {os.getenv('OPENROUTER_API_KEY')}",
            "Content-Type": "application/json"
        }

        self.model = os.getenv("OPENROUTER_MODEL")

    def analyze(self, question: str) -> dict:

        system_prompt = """
You are FinAgent AI's Query Analyzer.

Your ONLY responsibility is planning retrieval.

You DO NOT answer the user's question.

You MUST analyze the question and generate a retrieval plan.

Return ONLY valid JSON.

Schema:

{
  "intent": "",
  "confidence": 0.0,
  "retrieval_plan": {
      "profile": [],
      "summary": [],
      "transactions": [],
      "goals": [],
      "knowledge": []
  }
}

Intent must be one of:

financial_education
budget_analysis
goal_planning
investment_recommendation
transaction_analysis
general

Rules:

1. profile contains ONLY required profile fields.

Possible fields:

age
occupation
monthly_income
country
currency
risk_level
financial_experience

------------------------------------

2. summary contains ONLY required financial summaries.

Possible values:

total_income
total_expense
current_balance

------------------------------------

3. transactions

Possible values:

last_5
last_10
all

------------------------------------

4. goals

Possible values:

active_goals

------------------------------------

5. knowledge

Contains ONLY financial concepts needed for retrieval.

Examples:

sip

mutual funds

budgeting

emergency fund

tax

risk

fd

credit score

inflation

------------------------------------

Examples

Question:
What is SIP?

Output:

{
"intent":"financial_education",
"confidence":0.99,
"retrieval_plan":{
"profile":[],
"summary":[],
"transactions":[],
"goals":[],
"knowledge":["sip"]
}
}

-------------------------------

Question:

Can I invest ₹5000 every month in SIP?

Output:

{
"intent":"investment_recommendation",
"confidence":0.98,
"retrieval_plan":{
"profile":[
"monthly_income",
"risk_level",
"financial_experience"
],
"summary":[
"current_balance",
"total_income",
"total_expense"
],
"transactions":[
"last_5"
],
"goals":[
"active_goals"
],
"knowledge":[
"sip",
"risk",
"mutual funds"
]
}
}
"""

        payload = {

            "model": self.model,

            "messages": [

                {
                    "role": "system",
                    "content": system_prompt
                },

                {
                    "role": "user",
                    "content": question
                }

            ],

            "response_format": {
                "type": "json_object"
            },

            "temperature": 0

        }

        response = requests.post(
            self.url,
            headers=self.headers,
            json=payload,
            timeout=60
        )

        print("Status Code:", response.status_code)
        print(response.text)

        response.raise_for_status()

        data = response.json()

        content = data["choices"][0]["message"].get("content")

        try:
            analysis = json.loads(content)

        except json.JSONDecodeError:

            raise Exception(
                "Query Analyzer returned invalid JSON."
            )

        required = [
            "intent",
            "confidence",
            "retrieval_plan"
        ]
        print("\n===== QUERY ANALYZER OUTPUT =====")
        print(analysis)
        print("=================================\n")
        for key in required:

            if key not in analysis:

                raise Exception(
                    f"Missing key '{key}' in Query Analyzer output."
                )

        return analysis