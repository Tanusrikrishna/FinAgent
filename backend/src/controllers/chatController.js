const axios = require("axios");

const chat = async (req, res) => {
    try {
        const userId = req.user.id;
        const { message } = req.body;

        const response = await axios.post(
            "http://127.0.0.1:8000/chat",
            {
                user_id: userId,
                message: message
            }
        );

        res.status(200).json({
            reply: response.data.reply
        });

    } catch (error) {
        console.error("===== ERROR =====");
        console.error(error.response?.data);
        console.error(error.response?.status);
        console.error(error.message);
        console.error(error.stack);

        res.status(500).json({
            message: error.response?.data || error.message
        });
    }
};

module.exports = {
    chat
};