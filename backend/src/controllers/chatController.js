const openRouter = require("../config/openrouter");

const {
    getUserFinancialContext
} = require("../services/aiContextService");

const buildPrompt = require("../services/promptBuilder");

const chat = async (req, res) => {

    try {

        const userId = req.user.id;

        const { message } = req.body;

        // Get financial data
        const context = await getUserFinancialContext(userId);

        // Build prompt
        const prompt = buildPrompt(context, message);

        // Send to OpenRouter
        const response = await openRouter.post("/chat/completions", {

            model: process.env.OPENROUTER_MODEL,

            messages: [

                {
                    role: "system",
                    content: `
You are FinAgent AI.

You are a professional AI financial advisor.

Your responsibilities include:
- Personal budgeting
- Savings advice
- Goal planning
- Expense analysis
- Financial education
- Investment education (SIP, FD, Mutual Funds, Bonds)
- Loan guidance (informational only)

Always use the financial data provided in the user's prompt.
Never invent financial information.
If data is missing, ask follow-up questions.
Keep answers clear, practical, and supportive.
Do not provide legal, tax, or guaranteed investment advice.
`
                },

                {
                    role: "user",
                    content: prompt
                }

            ]

        });

        res.status(200).json({

            reply: response.data.choices[0].message.content

        });

    } catch (error) {

        console.log(error.response?.data || error.message);

        res.status(500).json({

            message: "OpenRouter Error"

        });

    }

};

module.exports = {
    chat
};