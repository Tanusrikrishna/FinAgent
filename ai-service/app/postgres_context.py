import os
from typing import Dict, Any

import psycopg2
from psycopg2.extras import RealDictCursor
from dotenv import load_dotenv

load_dotenv()


class PostgresRetriever:

    def __init__(self):

        self.connection = psycopg2.connect(
            host=os.getenv("DB_HOST"),
            port=os.getenv("DB_PORT"),
            database=os.getenv("DB_NAME"),
            user=os.getenv("DB_USER"),
            password=os.getenv("DB_PASSWORD")
        )

    # ---------------------------------------------------
    # Public API
    # ---------------------------------------------------

    def get_context(
        self,
        user_id: int,
        retrieval_plan: Dict[str, Any]
    ) -> Dict[str, Any]:

        context = {
            "profile": {},
            "summary": {},
            "transactions": [],
            "goals": []
        }

        with self.connection.cursor(
            cursor_factory=RealDictCursor
        ) as cursor:

            if retrieval_plan["profile"]:
                context["profile"] = self._fetch_profile(
                    cursor,
                    user_id,
                    retrieval_plan["profile"]
                )

            if retrieval_plan["summary"]:
                context["summary"] = self._fetch_summary(
                    cursor,
                    user_id
                )

            if retrieval_plan["transactions"]:
                context["transactions"] = self._fetch_transactions(
                    cursor,
                    user_id,
                    retrieval_plan["transactions"]
                )

            if retrieval_plan["goals"]:
                context["goals"] = self._fetch_goals(
                    cursor,
                    user_id
                )

        return context

    # ---------------------------------------------------
    # Profile
    # ---------------------------------------------------

    def _fetch_profile(
        self,
        cursor,
        user_id,
        fields
    ):

        cursor.execute(
            """
            SELECT *
            FROM profiles
            WHERE user_id=%s
            """,
            (user_id,)
        )

        row = cursor.fetchone()

        if not row:
            return {}

        return {

            field: row[field]

            for field in fields

            if field in row

        }

    # ---------------------------------------------------
    # Summary
    # ---------------------------------------------------

    def _fetch_summary(
        self,
        cursor,
        user_id
    ):

        cursor.execute(
            """
            SELECT

            COALESCE(
                SUM(
                    CASE
                    WHEN type='Income'
                    THEN amount
                    END
                ),
            0) AS total_income,

            COALESCE(
                SUM(
                    CASE
                    WHEN type='Expense'
                    THEN amount
                    END
                ),
            0) AS total_expense

            FROM transactions

            WHERE user_id=%s
            """,
            (user_id,)
        )

        row = cursor.fetchone()

        income = float(row["total_income"])
        expense = float(row["total_expense"])

        return {

            "total_income": income,

            "total_expense": expense,

            "current_balance": income - expense

        }

    # ---------------------------------------------------
    # Transactions
    # ---------------------------------------------------

    def _fetch_transactions(
        self,
        cursor,
        user_id,
        plan
    ):

        limit = 5

        if "last_10" in plan:
            limit = 10

        elif "all" in plan:
            limit = None

        if limit:

            cursor.execute(
                """
                SELECT

                transaction_date,

                type,

                category,

                amount,

                description

                FROM transactions

                WHERE user_id=%s

                ORDER BY transaction_date DESC

                LIMIT %s
                """,
                (user_id, limit)
            )

        else:

            cursor.execute(
                """
                SELECT

                transaction_date,

                type,

                category,

                amount,

                description

                FROM transactions

                WHERE user_id=%s

                ORDER BY transaction_date DESC
                """,
                (user_id,)
            )

        return cursor.fetchall()

    # ---------------------------------------------------
    # Goals
    # ---------------------------------------------------

    def _fetch_goals(
        self,
        cursor,
        user_id
    ):

        cursor.execute(
            """
            SELECT

            goal_name,

            target_amount,

            current_amount,

            target_date,

            status

            FROM goals

            WHERE user_id=%s
            """,
            (user_id,)
        )

        return cursor.fetchall()