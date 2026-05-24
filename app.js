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

// PUT create
app.put('/entries/:id', (req, res) => {
  const updatedRecord = {...req.body };
  const id = req.params.id;
  db.update( ({entries}) => entries.forEach( (e, i) => {entries[i] = e.id === id ? updatedRecord : e}))  
  res.status(200).json()
});

app.listen(3000, () => console.log('Server running on port 3000'));
