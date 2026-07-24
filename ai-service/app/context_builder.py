from typing import Dict


class ContextBuilder:

    @staticmethod
    def build(

        question,

        analysis,

        processed_context

    ):

        return {

            "metadata":{

                "intent":

                analysis["intent"],

                "confidence":

                analysis["confidence"]

            },

            "user_query":

            question,

            "context":

            processed_context

        }