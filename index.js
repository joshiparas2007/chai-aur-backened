require('dotenv').config();
const express = require('express');
const app = express();

// debug output to check env loaded
console.log('Loaded PORT from env:', process.env.PORT);

const port = process.env.PORT || 4000;
app.get('/', (req, res) => {
  res.send('ok');
});

app.get('/hi', (req, res) => {
  res.send('Hello brother');
});

app.listen(port, () => {
  console.log(`✅ Server running on http://localhost:${port}`);
});
