from typing import Dict


class PromptComposer:

    @staticmethod
    def build(context: Dict) -> str:

        metadata = context["metadata"]

        user_context = context["context"]

        profile = user_context.get("profile", {})

        summary = user_context.get("summary", {})

        transaction_summary = user_context.get("transaction_summary", {})

        goal_summary = user_context.get("goal_summary", {})

        knowledge = user_context.get("knowledge", [])

        # -----------------------------
        # USER PROFILE
        # -----------------------------

        profile_text = "\n".join(
            f"{key.replace('_',' ').title()}: {value}"
            for key, value in profile.items()
        ) or "No profile information available."

        # -----------------------------
        # FINANCIAL SUMMARY
        # -----------------------------

        summary_text = "\n".join(
            f"{key.replace('_',' ').title()}: {value}"
            for key, value in summary.items()
        ) or "No financial summary available."

        # -----------------------------
        # TRANSACTION SUMMARY
        # -----------------------------

        transaction_text = "\n".join(
            f"{key.replace('_',' ').title()}: {value}"
            for key, value in transaction_summary.items()
        ) or "No transaction information available."

        # -----------------------------
        # GOAL SUMMARY
        # -----------------------------

        goal_text = "\n".join(
            f"{key.replace('_',' ').title()}: {value}"
            for key, value in goal_summary.items()
        ) or "No active goals."

        # -----------------------------
        # KNOWLEDGE
        # -----------------------------

        knowledge_text = ""

        if knowledge:

            for i, doc in enumerate(knowledge, start=1):

                knowledge_text += f"""

Document {i}
Source : {doc['source']}
Page   : {doc['page']}

Content:
{doc['content']}

----------------------------------------
"""

        else:

            knowledge_text = "No external financial knowledge retrieved."

        prompt = f"""
====================================================
FINAGENT AI
====================================================

USER QUESTION
----------------------------------------------------

{context["user_query"]}

====================================================
QUERY ANALYSIS
====================================================

Intent:
{metadata["intent"]}

Confidence:
{metadata["confidence"]}

====================================================
USER PROFILE
====================================================

{profile_text}

====================================================
FINANCIAL SUMMARY
====================================================

{summary_text}

====================================================
TRANSACTION SUMMARY
====================================================

{transaction_text}

====================================================
GOAL SUMMARY
====================================================

{goal_text}

====================================================
RETRIEVED FINANCIAL KNOWLEDGE
====================================================

{knowledge_text}

====================================================
REASONING INSTRUCTIONS
====================================================

You are FinAgent AI.

Your task is to generate personalized financial recommendations.

Use the information in the following priority order:

1. User Financial Context
2. Retrieved Financial Knowledge
3. General Financial Reasoning

Guidelines:

• Never invent user financial data.

• If personal financial data is available, personalize your answer.

• If financial knowledge is retrieved, ground your explanation using it.

• Combine both sources whenever possible.

• If information is missing, clearly mention what additional information is required.

• Explain WHY you are giving the recommendation.

• Mention possible risks whenever applicable.

• Never give guaranteed investment advice.

• Keep the response professional, practical, and easy to understand.

====================================================
"""

        return prompt