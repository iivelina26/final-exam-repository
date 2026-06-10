const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.send('Welcome to the application!');
});

app.listen(PORT, () => {
  console.log(Server running on port );
});

module.exports = app;
