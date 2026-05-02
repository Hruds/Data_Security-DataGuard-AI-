const express = require('express');
const cors = require('cors');
const path = require('path');
const aiEngine = require('./ai_engine');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Serve static frontend files
app.use(express.static(path.join(__dirname, 'public')));

// API Endpoint to get system analysis
app.get('/api/analysis', (req, res) => {
    try {
        const analysis = aiEngine.analyzeLogs();
        res.json(analysis);
    } catch (error) {
        console.error("Error analyzing logs:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

// API Endpoint to simulate Auto-Lockdown
app.post('/api/lockdown', (req, res) => {
    // In a real scenario, this would revoke tokens, block IPs, etc.
    const { action } = req.body;
    
    if (action === 'ACTIVATE') {
        res.json({ message: "SYSTEM LOCKDOWN ENGAGED. All unauthorized access revoked.", status: "LOCKED" });
    } else {
        res.status(400).json({ error: "Invalid Action" });
    }
});

// Start Server
app.listen(PORT, () => {
    console.log(`DataGuard AI Server is running on http://localhost:${PORT}`);
});
