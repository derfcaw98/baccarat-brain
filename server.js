const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// --- YOUR SECRET LOGIC (REMOTE BRAIN) ---
let unit = 50;
let sUnits = [1, 2, 3, 6];

app.post('/get-bet', (req, res) => {
    const { history, userId } = req.body;
    
    // We only process if we have at least 2 hands
    if (!history || history.length < 2) {
        return res.json({ recommendation: "WAITING", stake: "---" });
    }

    // This is where your private D'Alembert or 1-2-3-6 logic runs
    // For now, let's use the 1-2-3-6 logic as a test
    let streakIdx = (history.length - 2) % 4; 
    let predictedBet = history[history.length - 2]; // Follow last
    let currentStake = unit * sUnits[streakIdx];

    res.json({
        recommendation: (predictedBet === 'B' ? "BANKER" : "PLAYER"),
        stake: currentStake + " PHP"
    });
});

const PORT = process.env.PORT || 10000;
app.listen(PORT, () => console.log(`Brain is active on port ${PORT}`));