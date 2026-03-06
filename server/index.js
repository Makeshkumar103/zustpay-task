import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import dotenv from 'dotenv'

dotenv.config()

const app = express()
app.use(cors())
app.use(express.json())

// Form entry schema for MongoDB
const formEntrySchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  dob: { type: String, required: true },
  age: { type: Number, required: true },
}, { timestamps: true })

const FormEntry = mongoose.model('FormEntry', formEntrySchema)

// Connect to MongoDB
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/formdb'
mongoose.connect(MONGODB_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.error('MongoDB connection error:', err))

// POST /api/firstapi - save form data to MongoDB
app.post('/api/firstapi', async (req, res) => {
  try {
    const { name, email, dob, age } = req.body
    console.log(req.body,"hi")

    const entry = new FormEntry({ name, email, dob, age: Number(age) })
    await entry.save()
    res.status(201).json({ success: true, data: entry })
  } catch (err) {
    res.status(400).json({ success: false, error: err.message })
  }
})

// GET /api/secondapi - get all form data from MongoDB
app.get('/api/secondapi', async (req, res) => {
  try {
    const entries = await FormEntry.find().sort({ createdAt: -1 })
    res.json({ success: true, data: entries })
  } catch (err) {
    res.status(500).json({ success: false, error: err.message })
  }
})

// POST /api/firstdb - save form data to MongoDB (same as firstapi)
app.post('/api/firstdb', async (req, res) => {
  try {
    const { name, email, dob, age } = req.body
    const entry = new FormEntry({ name, email, dob, age: Number(age) })
    await entry.save()
    res.status(201).json({ success: true, data: entry })
  } catch (err) {
    res.status(400).json({ success: false, error: err.message })
  }
})

// GET /api/seconddb - get all form data from MongoDB (same as secondapi)
app.get('/api/seconddb', async (req, res) => {
  try {
    const entries = await FormEntry.find().sort({ createdAt: -1 })
    res.json({ success: true, data: entries })
  } catch (err) {
    res.status(500).json({ success: false, error: err.message })
  }
})

const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`))
