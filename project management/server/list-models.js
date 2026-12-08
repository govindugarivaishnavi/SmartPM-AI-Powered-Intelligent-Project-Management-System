require('dotenv').config();
const { GoogleGenerativeAI } = require("@google/generative-ai");

async function check() {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const models = ["gemini-flash-latest"];
    let results = [];
    for (const name of models) {
        try {
            const m = genAI.getGenerativeModel({ model: name });
            await m.generateContent("hi");
            results.push(`PASS: ${name}`);
        } catch (e) {
            results.push(`FAIL: ${name} (${e.message.substring(0, 50)})`);
        }
    }
    console.log("RESULTS_START");
    console.log(results.join("\n"));
    console.log("RESULTS_END");
}
check();
