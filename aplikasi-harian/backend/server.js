const express = require('express');
const fetch = require('node-fetch');
const cors = require('cors');

const app = express();
app.use(cors());

// Proxy saham (contoh dummy)
app.get('/api/stocks', async (req,res)=>{
  const symbol = req.query.symbol || "BBRI";
  res.json({symbol, price: 5000 + Math.floor(Math.random()*500)});
});

// Proxy ayat Alkitab (contoh dummy)
app.get('/api/bible/verse-of-day', async (req,res)=>{
  res.json({reference: "Yohanes 3:16", text: "Karena begitu besar kasih Allah akan dunia ini..."});
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, ()=> console.log("Backend running on port", PORT));
