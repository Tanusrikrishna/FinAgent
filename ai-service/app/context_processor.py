from collections import Counter
from typing import Dict, List


class ContextProcessor:

    @staticmethod
    def process(
        analysis: Dict,
        sql_context: Dict,
        rag_context: List[Dict]
    ) -> Dict:

        profile = sql_context.get("profile", {})

        summary = sql_context.get("summary", {})

        transactions = sql_context.get("transactions", [])

        goals = sql_context.get("goals", [])
        intent = analysis["intent"]
        # -----------------------------------
        # Transaction Summary
        # -----------------------------------

        transaction_summary = {}

        if transactions and intent in [

        "budget_analysis",

        "transaction_analysis",

        "investment_recommendation"

        ]:

            category_counter = Counter()

            income = 0
            expense = 0

            for t in transactions:

                category_counter[t["category"]] += 1

                if t["type"] == "Income":
                    income += 1
                else:
                    expense += 1

            transaction_summary = {

                "total_transactions": len(transactions),

                "income_transactions": income,

                "expense_transactions": expense,

                "top_categories":

                    category_counter.most_common(3),

                "latest_transaction":

                    transactions[0]

            }

        # -----------------------------------
        # Goal Summary
        # -----------------------------------

        goal_summary = {}

        if goals and intent in [

    "goal_planning",

    "investment_recommendation"

]:

            completed = 0

            progress = []

            for goal in goals:

                if goal["status"] == "Completed":
                    completed += 1

                percentage = 0

                if goal["target_amount"] > 0:

                    percentage = round(

                        goal["current_amount"]

                        /

                        goal["target_amount"]

                        *100,

                        2

                    )

                progress.append({

                    "goal":goal["goal_name"],

                    "progress":percentage

                })

            goal_summary = {

                "active_goals":len(goals),

                "completed_goals":completed,

                "progress":progress

            }

        # -----------------------------------
        # Knowledge Optimization
        # -----------------------------------

        if intent == "financial_education":

            optimized_knowledge = rag_context[:5]

        else:

            optimized_knowledge = rag_context[:3]

        return {

            "profile":profile,

            "summary":summary,

            "transaction_summary":transaction_summary,

            "goal_summary":goal_summary,

            "knowledge":optimized_knowledge

        }