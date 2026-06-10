const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// SECURITY FIX: replaced eval() with a safe arithmetic-only parser
function safeCalculate(formula) {
  // Allow only numbers, operators, spaces, and parentheses
  if (!/^[\d\s\+\-\*\/\(\)\.]+$/.test(formula)) {
    throw new Error('Invalid formula: only arithmetic expressions are allowed');
  }
  // Use Function constructor scoped to arithmetic only
  return Function('"use strict"; return (' + formula + ')')();
}

app.post('/api/calculate', (req, res) => {
  try {
    const formula = req.body.formula;
    if (!formula || typeof formula !== 'string') {
      return res.status(400).json({ error: 'formula must be a non-empty string' });
    }
    const result = safeCalculate(formula);
    res.json({ result });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.get('/', (req, res) => {
  res.send('Welcome to the application!');
});

app.listen(PORT, () => {
  console.log(Server running on port );
});

module.exports = app;
