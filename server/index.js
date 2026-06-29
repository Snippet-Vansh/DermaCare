import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import authRoutes from './routes/auth.js'
import scanRoutes from './routes/scan.js'

const app = express()
const PORT = process.env.PORT || 5000
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/dermacare'

app.use(cors())
app.use(express.json({ limit: '50mb' }))

app.use('/api/auth', authRoutes)
app.use('/api/scan', scanRoutes)

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
  mongoose.connect(MONGO_URI, { serverSelectionTimeoutMS: 3000, connectTimeoutMS: 3000 })
    .then(() => console.log('Connected to MongoDB'))
    .catch((err) => console.error('MongoDB not available:', err.message))
})
