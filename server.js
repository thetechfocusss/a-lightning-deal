const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

app.use(express.static(__dirname));

// Mock Database
let stock = 5; 

const wait = ms => new Promise(res => setTimeout(res, ms));

// Serve Frontend
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'lightning.html'));
});

// API Route
app.post('/api/deal/claim', async (req, res) => {
  console.log('POST /api/deal/claim');

  console.log('Step 1 — Checking Inventory State...');
  await wait(800); 

  if (stock > 0) {
    console.log(`Step 2 — Stock Available (${stock}). Locking item...`);
    await wait(700);
    
    stock--; // Decrement Stock
    console.log(`Step 3 — Purchase confirmed. New Stock: ${stock}`);
    await wait(600);

    res.status(200).json({ success: true, message: "Claimed" });
    console.log('Response sent → 200 OK');
  } else {
    console.log('Step 2 — Stock Empty. Rejecting request.');
    res.status(400).json({ success: false, message: "Sold Out" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});