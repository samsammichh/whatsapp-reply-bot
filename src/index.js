const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
require('dotenv').config();

const { generateReply } = require('./ai');
const { logInteraction } = require('./logger');

const TARGET_NAME = process.env.TARGET_CONTACT_NAME;
const TARGET_NUMBER = process.env.TARGET_PHONE_NUMBER;

console.log('Initializing WhatsApp Mom Bot...');
console.log(`Target Contact: Name="${TARGET_NAME}", Number="${TARGET_NUMBER}"`);

// Create a new client instance
// Changed clientId to force a new session if the old one is corrupted or locked
const client = new Client({
    authStrategy: new LocalAuth({ clientId: 'mom-bot-session-v4' }), // Incremented version to ensure clean slate
    puppeteer: {
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    }
});

console.log('Client initialized, starting...');

// When the client is ready, run this code (only once)
client.on('ready', () => {
    console.log('Client is ready!');
});

// Authentication failure
client.on('auth_failure', msg => {
    console.error('AUTHENTICATION FAILURE', msg);
});

// Disconnected
client.on('disconnected', (reason) => {
    console.log('Client was disconnected', reason);
});

// Listening to all incoming messages
client.on('qr', (qr) => {
    console.log('QR RECEIVED. Scan this with your WhatsApp:');
    
    // Using qrcode-terminal with small: true provides the best compact balance
    qrcode.generate(qr, { small: true });
});

// Listening to all incoming messages
client.on('message', async msg => {
    try {
        const contact = await msg.getContact();
        const chat = await msg.getChat();
        
        // --- IDENTIFICATION LOGIC ---
        let isMom = false;

        // Check Phone Number
        if (TARGET_NUMBER && contact.number === TARGET_NUMBER) {
            isMom = true;
        } 
        // Check Name
        else if (TARGET_NAME && (contact.name === TARGET_NAME || contact.pushname === TARGET_NAME)) {
            isMom = true;
        }

        // --- PROCESSING ---
        if (isMom) {
            console.log(`Received message from Mom: "${msg.body}"`);

            // Optional: Simulate reading delay or typing status
            await chat.sendStateTyping();
            
            // Generate AI Reply
            const replyText = await generateReply(msg.body);

            if (replyText) {
                // Stop typing simulation
                await chat.clearState();

                // Send the reply
                await msg.reply(replyText);
                console.log(`Replied: "${replyText}"`);

                // Log the interaction
                logInteraction(msg.body, replyText);
            } else {
                console.log('Failed to generate reply. No message sent.');
            }
        }
    } catch (err) {
        console.error('Error handling message:', err);
    }
});

// Start the client
client.initialize();
