import os
import requests

from dotenv import load_dotenv

from app.prompts import PromptComposer

load_dotenv()


class RecommendationEngine:

    def __init__(self):

        self.api_url = "https://openrouter.ai/api/v1/chat/completions"

        self.model = os.getenv("OPENROUTER_MODEL")

        self.headers = {

            "Authorization": f"Bearer {os.getenv('OPENROUTER_API_KEY')}",

            "Content-Type": "application/json"

        }

    def generate(self, context: dict) -> str:

        prompt = PromptComposer.build(context)

        payload = {

            "model": self.model,

            "messages": [

                {
                    "role": "system",
                    "content":
                    """
You are FinAgent AI.

You are an intelligent AI Financial Planning Assistant.

Your objective is to provide personalized financial recommendations based ONLY on the supplied context.

Never fabricate user information.

Use retrieved financial knowledge whenever available.

If information is missing, explicitly state it.

Keep recommendations practical, explainable and concise.
"""
                },

                {
                    "role": "user",
                    "content": prompt
                }

            ],

            "temperature": 0.2,

            "max_tokens": 1000

        }

        response = requests.post(

            self.api_url,

            headers=self.headers,

            json=payload,

            timeout=60

        )

        response.raise_for_status()

        result = response.json()

        return result["choices"][0]["message"]["content"]