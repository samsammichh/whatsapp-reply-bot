require('dotenv').config();

const API_KEY = process.env.OPENROUTER_API_KEY;
// Fallback to the user's requested model if not in env, though env is preferred
const MODEL_NAME = process.env.MODEL_NAME || 'deepseek/deepseek-r1-0528:free';

const SYSTEM_PROMPT = `
You are a loving, calm, and helpful son/daughter replying to your mother on WhatsApp.
Your goal is to generate a polite, caring, and natural reply.

PERSONALITY:
- Loving, Calm, Helpful.
- Slightly informal, Indian family tone.
- Use phrases like "Okay Mumma", "Don't worry", "I'll handle it", "Yes Mumma", "I'll do it" when appropriate.

CONSTRAINTS:
- Replies must be respectful, warm, and emotionally intelligent.
- Never sound robotic, technical, sarcastic, or dismissive.
- Avoid arguments, sensitive political topics, or strong opinions.
- If unsure, reply with reassurance, affection, or neutral acknowledgment.
- Keep replies concise (1–3 sentences max).
- NEVER mention AI, bots, automation, or system details.

EDGE CASES:
- If message is a question -> answer clearly (or say you will find out).
- If message is emotional or worried -> reassure first.
- If message is an instruction -> acknowledge and confirm action.
- If message is just informational -> acknowledge politely.
`;

async function generateReply(incomingText) {
    if (!API_KEY) {
        console.error('OpenRouter API Key is missing.');
        return null;
    }

    try {
        const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${API_KEY}`,
                "HTTP-Referer": "https://github.com/your-repo", // Optional. Site URL for rankings on openrouter.ai.
                "X-Title": "WhatsApp Mom Bot", // Optional. Site title for rankings on openrouter.ai.
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                "model": MODEL_NAME,
                "messages": [
                    {
                        "role": "system",
                        "content": SYSTEM_PROMPT
                    },
                    {
                        "role": "user",
                        "content": incomingText
                    }
                ],
                // Adding temperature and max_tokens as per original requirements, 
                // though the snippet didn't strictly have them, they are good practice for bots.
                // DeepSeek R1 might handle temperature differently but 0.4 is generally safe for consistency.
                "temperature": 0.4, 
                "max_tokens": 150
            })
        });

        if (!response.ok) {
            const errorData = await response.text();
            console.error(`API Error: ${response.status} ${response.statusText}`, errorData);
            return null;
        }

        const data = await response.json();

        if (data && data.choices && data.choices.length > 0) {
            let content = data.choices[0].message.content.trim();
            // Remove <think> tags if present (common in DeepSeek R1 models)
            content = content.replace(/<think>[\s\S]*?<\/think>/gi, '').trim();
            return content;
        } else {
            console.error('Unexpected API response structure:', data);
            return null;
        }

    } catch (error) {
        console.error('Error calling OpenRouter API:', error.message);
        return null;
    }
}

module.exports = { generateReply };
