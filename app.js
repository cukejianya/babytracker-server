const { JSONFileSyncPreset } = require('lowdb/node');
const express = require('express');
const cors = require('cors');

const app = express();

app.use(express.json());
app.use(cors({
  origin: 'http://localhost:4173',
  credentials: true,
}));

const defaultData = { entries: [] }
const db = JSONFileSyncPreset('db.json', defaultData)

// GET all
app.get('/entries', (req, res) => {
  db.read()
  res.json(db.data);
});

// POST create
app.post('/entries', (req, res) => {
  const newRecord = { ...req.body, id: crypto.randomUUID(), created_at: new Date().toJSON() };
  db.update( ({entries}) => entries.push(newRecord) );
  res.status(201).json(newRecord);
});

// PUT update 
app.put('/entries/:id', (req, res) => {
  const updatedRecord = {...req.body };
  const id = req.params.id;
  db.read();
  const idx = db.data.entries.findIndex( e => e.id === id);
  db.data.entries[idx] = updatedRecord; 
  db.write();
  res.status(200).json(true)
});

// DELETE delete
app.delete('/entries/:id', (req, res) => {
  const id = req.params.id;
  db.read();
  db.data.entries = db.data.entries.filter(e => e.id !== id);
  db.write();
  res.status(200).json(true)
});

app.listen(3000, () => console.log('Server running on port 3000'));
