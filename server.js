const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const ordersFile = path.join(__dirname, 'orders.json');

app.get('/api/orders', (req, res) => {
  fs.readFile(ordersFile, 'utf8', (err, data) => {
    if (err) return res.json([]);
    res.json(JSON.parse(data || '[]'));
  });
});

app.post('/api/orders', (req, res) => {
  const newOrder = req.body;
  fs.readFile(ordersFile, 'utf8', (err, data) => {
    let orders = [];
    if (!err && data) orders = JSON.parse(data);
    orders.push(newOrder);
    fs.writeFile(ordersFile, JSON.stringify(orders, null, 2), err2 => {
      if (err2) return res.status(500).send('Error saving order');
      res.json({ message: 'Order saved' });
    });
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
