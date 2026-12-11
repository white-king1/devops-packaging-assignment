require('dotenv').config();
const express = require('express');
const app = express();

const port = process.env.PORT || 3000;
const environment = process.env.NODE_ENV || 'development';

app.get('/health', (req, res) => {
  res.json({ status: 'OK', environment: environment });
});

app.listen(port, () => {
  console.log(`Server running on port ${port} in ${environment} mode`);
});
