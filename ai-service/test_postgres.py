from app.postgres_context import PostgresRetriever

retriever = PostgresRetriever()

retrieval_plan = {

    "profile": [

        "age",
        "occupation",
        "monthly_income",
        "country",
        "currency",
        "risk_level",
        "financial_experience"

    ],

    "summary": [

        "total_income",
        "total_expense",
        "current_balance"

    ],

    "transactions": [

        "last_5"

    ],

    "goals": [

        "active_goals"

    ],

    "knowledge": []

}

context = retriever.get_context(

    user_id=2,

    retrieval_plan=retrieval_plan

)

print("\n================ PROFILE ================\n")
print(context["profile"])

print("\n================ SUMMARY ================\n")
print(context["summary"])

print("\n================ TRANSACTIONS ================\n")

for transaction in context["transactions"]:

    print(transaction)

print("\n================ GOALS ================\n")

for goal in context["goals"]:

    print(goal)