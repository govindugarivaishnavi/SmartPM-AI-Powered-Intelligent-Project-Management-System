require('dotenv').config();
const { GoogleGenerativeAI } = require("@google/generative-ai");

async function testGemini() {
    console.log("🚀 Testing Gemini API Connection...");

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
        console.error("❌ Error: GEMINI_API_KEY is not set in .env file");
        process.exit(1);
    }

    try {
        const genAI = new GoogleGenerativeAI(apiKey);

        // Test Model 1: Plain Text
        console.log("\n1. Testing Text Generation (gemini-flash-latest)...");
        const model = genAI.getGenerativeModel({
            model: "gemini-flash-latest",
            systemInstruction: "You are a helpful project management assistant."
        });

        const result = await model.generateContent("Suggest 3 names for a project management app for AI developers.");
        console.log("✅ Response:", result.response.text().trim());

        // Test Model 2: JSON Mode
        console.log("\n2. Testing JSON Mode...");
        const jsonModel = genAI.getGenerativeModel({
            model: "gemini-flash-latest",
            systemInstruction: "Return a JSON object with a list of 3 project risks."
        });

        const jsonResult = await jsonModel.generateContent({
            contents: [{ role: "user", parts: [{ text: "Project: Building a decentralized social media platform." }] }],
            generationConfig: { responseMimeType: "application/json" }
        });

        console.log("✅ JSON Response:", JSON.parse(jsonResult.response.text().trim()));

        console.log("\n✨ Gemini API is working PERFECTLY!");
    } catch (error) {
        console.error("❌ Gemini API Error:", error);
        if (error.response) {
            console.error("❌ Response Details:", error.response);
        }
    }
}

testGemini();
