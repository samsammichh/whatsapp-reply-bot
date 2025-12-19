# WhatsApp Mom Bot 🤖❤️

A tiny AI automation system that automatically replies to your mother’s WhatsApp messages using the DeepSeek model via OpenRouter API.

## Goal
Automatically generate polite, caring, and natural replies to your mother, ensuring you're always responsive even when busy.

## Features
- **Auto-Reply**: Detects messages from "Mom" and replies instantly.
- **DeepSeek AI**: Uses advanced LLM for natural, context-aware responses.
- **Personality Engine**: Configured to be loving, calm, helpful, and slightly informal (Indian family tone).
- **Safety**: Avoids sensitive topics, remains respectful, and never mentions it's an AI.
- **Logging**: Keeps a local JSON log of all automated interactions.

## Project Structure
```
whatsapp-mom-bot/
├── src/
│   ├── index.js      # Main bot entry point (WhatsApp client)
│   ├── ai.js         # OpenRouter API integration & System Prompt
│   ├── logger.js     # Simple JSON file logger
├── .env              # Environment variables (API keys, Config)
├── package.json      # Dependencies
└── README.md         # Instructions
```

## Prerequisites
- **Node.js** (v14 or higher)
- **WhatsApp Account** (on your phone)
- **OpenRouter API Key** (for DeepSeek model)

## Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure Environment**
   - Open `.env` file.
   - Add your **OpenRouter API Key**.
   - Set the **Target Contact**. You can use the name exactly as it appears in your WhatsApp contact list (e.g., "Mom") or the phone number (without `+`, e.g., `919876543210`).
   
   Example `.env`:
   ```env
   OPENROUTER_API_KEY=sk-or-v1-xxxxxxxxxxxxxxxx
   TARGET_CONTACT_NAME=Mom
   TARGET_PHONE_NUMBER=919876543210
   MODEL_NAME=deepseek/deepseek-chat
   ```

3. **Run the Bot**
   ```bash
   npm start
   ```

4. **Login**
   - The terminal will display a **QR Code**.
   - Open WhatsApp on your phone -> Linked Devices -> Link a Device.
   - Scan the QR code.
   - The bot is now active!

## Customization
You can adjust the AI's personality in `src/ai.js` by modifying the `SYSTEM_PROMPT` variable.

## Logs
Interactions are saved in `interaction_log.json` in the project root.

## Disclaimer
Use responsibly. This bot uses your personal WhatsApp account. Excessive automation or spamming can lead to account bans by WhatsApp. This script is intended for personal, low-volume use (like replying to your mom).
# wa-reply-bot
