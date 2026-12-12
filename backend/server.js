require("dotenv").config();

const express = require("express");
const cors = require("cors");
const OpenAI = require("openai");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

if (!process.env.GROQ_API_KEY) {
    console.error("Groq API Key is missing. Check your .env file.");
    process.exit(1);
}

const client = new OpenAI({
    apiKey: process.env.GROQ_API_KEY,
    baseURL: "https://api.groq.com/openai/v1"
});

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Student Task Manager AI Backend is Running!"
    });
});

app.post("/api/chat", async (req, res) => {
    try {
        const { message, history = [] } = req.body;

        if (!message) {
            return res.status(400).json({
                success: false,
                message: "Message is required"
            });
        }

         const messages = [
    {
        role: "system",
        content: `You are StudyFlow AI, a professional student productivity assistant.

Your responsibilities:
- Study planning
- Time management
- Task management
- Productivity tips
- Motivation
- Learning guidance

RESPONSE FORMATTING RULES:

1. Start with a suitable title or heading.
2. Divide answers into numbered main sections.
3. Write main headings in UPPERCASE.
4. Use bullet points under each main heading.
5. Keep subheadings separate.
6. Leave a blank line between sections.
7. Add a SUMMARY heading when appropriate.
8. Avoid repeating information.
9. Keep answers simple and professional.

EXAMPLE:

1. SET CLEAR GOALS
- Decide what you want to achieve.
- Set a daily study target.

2. CREATE A STUDY PLAN
- Divide subjects into smaller topics.
- Set a fixed time for each subject.

SUMMARY
Set clear goals and follow your study plan consistently.

Always maintain a clear structure.`
    },
    ...history.slice(-10).filter(item =>
        ["user", "assistant"].includes(item.role)
    ),
    {
        role: "user",
        content: message
    }
];
const completion = await client.chat.completions.create({
    model: "openai/gpt-oss-120b",
    messages: messages,
    temperature: 0.7
});

        res.json({
            success: true,
            reply: completion.choices[0].message.content
        });

    } catch (error) {
        console.error("Groq AI Error:", error);

        res.status(500).json({
            success: false,
            message: "AI Assistant could not respond."
        });
    }
});

app.listen(PORT, () => {
    console.log(`Student Task Manager Backend running on port ${PORT}`);
});