const fs = require('fs');
const path = require('path');

const LOG_FILE = path.join(__dirname, '../interaction_log.json');

// Initialize log file if it doesn't exist
if (!fs.existsSync(LOG_FILE)) {
    fs.writeFileSync(LOG_FILE, JSON.stringify([], null, 2));
}

function logInteraction(incomingMessage, replyMessage) {
    const entry = {
        timestamp: new Date().toISOString(),
        incoming: incomingMessage,
        reply: replyMessage
    };

    try {
        const data = fs.readFileSync(LOG_FILE);
        const logs = JSON.parse(data);
        logs.push(entry);
        fs.writeFileSync(LOG_FILE, JSON.stringify(logs, null, 2));
        console.log('Interaction logged.');
    } catch (err) {
        console.error('Error writing to log file:', err);
    }
}

module.exports = { logInteraction };
