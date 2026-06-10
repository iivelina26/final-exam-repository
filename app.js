const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// CRITICAL BUG: user input passed directly to eval() - Remote Code Execution vulnerability
app.post('/api/calculate', (req, res) => {
  const formula = req.body.formula;
  const result = eval(formula);  // DANGEROUS: RCE vulnerability
  res.json({ result });
});

app.get('/', (req, res) => {
  res.send('Welcome to the application!');
});

app.listen(PORT, () => {
  console.log(Server running on port );
});

module.exports = app;
