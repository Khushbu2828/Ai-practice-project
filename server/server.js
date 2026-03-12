// server/server.js
import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import { GoogleGenerativeAI } from "@google/generative-ai"; // Note the correct name

const app = express();
app.use(cors()); 
app.use(express.json());

// 1. Initialize Gemini with your API Key from .env
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
console.log("Gemini Initialized with API Key:", process.env.GEMINI_API_KEY ? "Yes" : "No");

app.post('/api/chat', async (req, res) => {
    try {
        const { message } = req.body;

        // 2. Specify the model (gemini-1.5-flash is great for apps)
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

        // 3. Generate the response using the message from React
        const result = await model.generateContent(message);
        const response = await result.response;
        const text = response.text();

        console.log("AI Response:", text);

        res.json({ reply: text });
    } catch (error) {
        console.error("Gemini Error:", error);
        res.status(500).json({ error: "Something went wrong with the AI" });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));