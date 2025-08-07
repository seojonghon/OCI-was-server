const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
  origin: process.env.WEB_CLIENT_ORIGIN,
}));

app.get('/api/data', (req, res) => {
  res.json({ message: "백엔드에서 보내는 데이터" });
});

app.listen(PORT, () => {
  console.log(`WAS is running on http://0.0.0.0:${PORT}`);
});

